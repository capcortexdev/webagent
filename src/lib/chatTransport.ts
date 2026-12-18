import {
  parseJsonEventStream,
  uiMessageChunkSchema,
  type ChatTransport,
  type UIMessage,
  type UIMessageChunk,
} from "ai";

export interface RagSource {
  title?: string;
  url?: string;
  snippet?: string;
}

export function getMessageText(message: UIMessage): string {
  return message.parts
    .filter((part): part is Extract<UIMessage["parts"][number], { type: "text" }> => part.type === "text")
    .map((part) => part.text)
    .join("");
}

function createTextChunkStream(
  emit: (controller: ReadableStreamDefaultController<UIMessageChunk>) => Promise<void>
): ReadableStream<UIMessageChunk> {
  return new ReadableStream<UIMessageChunk>({
    async start(controller) {
      try {
        await emit(controller);
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });
}

function enqueueTextMessage(
  controller: ReadableStreamDefaultController<UIMessageChunk>,
  text: string,
  sources: RagSource[] = []
) {
  const textId = "text-1";
  controller.enqueue({ type: "start" });
  controller.enqueue({ type: "start-step" });
  controller.enqueue({ type: "text-start", id: textId });
  if (text) {
    controller.enqueue({ type: "text-delta", id: textId, delta: text });
  }
  controller.enqueue({ type: "text-end", id: textId });

  sources.forEach((source, index) => {
    const sourceId = `source-${index + 1}`;
    if (source.url) {
      controller.enqueue({
        type: "source-url",
        sourceId,
        url: source.url,
        title: source.title || source.url,
      });
    } else if (source.title || source.snippet) {
      controller.enqueue({
        type: "source-document",
        sourceId,
        mediaType: "text/plain",
        title: source.title || `Source ${index + 1}`,
        filename: source.snippet,
      });
    }
  });

  controller.enqueue({ type: "finish-step" });
  controller.enqueue({ type: "finish" });
}

function extractJsonReply(payload: unknown): { text: string; sources: RagSource[] } {
  if (typeof payload === "string") {
    return { text: payload, sources: [] };
  }
  if (!payload || typeof payload !== "object") {
    return { text: "", sources: [] };
  }

  const obj = payload as Record<string, unknown>;
  const nested = obj.data && typeof obj.data === "object" ? (obj.data as Record<string, unknown>) : undefined;

  const extractChoicesText = (container: Record<string, unknown> | undefined): string | undefined => {
    if (!container || !Array.isArray(container.choices) || container.choices.length === 0) {
      return undefined;
    }
    const first = container.choices[0];
    if (!first || typeof first !== "object") return undefined;
    const choice = first as Record<string, unknown>;
    const msg = choice.message && typeof choice.message === "object" ? (choice.message as Record<string, unknown>) : undefined;
    if (typeof msg?.content === "string") return msg.content;
    if (typeof choice.text === "string") return choice.text;
    return undefined;
  };

  const messageObj =
    obj.message && typeof obj.message === "object" ? (obj.message as Record<string, unknown>) : undefined;

  const textCandidates = [
    extractChoicesText(obj),
    extractChoicesText(nested),
    typeof messageObj?.content === "string" ? messageObj.content : undefined,
    obj.answer,
    obj.reply,
    obj.response,
    obj.message,
    obj.text,
    obj.content,
    obj.output,
    obj.result,
    nested?.answer,
    nested?.reply,
    nested?.response,
    nested?.message,
    nested?.text,
    nested?.content,
  ];

  const text = (textCandidates.find((value): value is string => typeof value === "string") ?? "").trim();

  const rawSources = Array.isArray(obj.ragSources)
    ? obj.ragSources
    : Array.isArray(obj.sources)
      ? obj.sources
      : Array.isArray(obj.citations)
        ? obj.citations
        : Array.isArray(obj.documents)
          ? obj.documents
          : [];

  const sources: RagSource[] = rawSources
    .map((item): RagSource | null => {
      if (typeof item === "string") {
        return item.startsWith("http") ? { url: item, title: item } : { title: item };
      }
      if (item && typeof item === "object") {
        const s = item as Record<string, unknown>;
        return {
          title:
            typeof s.title === "string"
              ? s.title
              : typeof s.name === "string"
                ? s.name
                : typeof s.documentName === "string"
                  ? s.documentName
                  : typeof s.fileName === "string"
                    ? s.fileName
                    : typeof s.source === "string"
                      ? s.source
                      : undefined,
          url: typeof s.url === "string" ? s.url : typeof s.href === "string" ? s.href : undefined,
          snippet: typeof s.snippet === "string" ? s.snippet : typeof s.content === "string" ? s.content : undefined,
        };
      }
      return null;
    })
    .filter((item): item is RagSource => Boolean(item && (item.title || item.url || item.snippet)));

  return { text, sources };
}

const UI_CHUNK_TYPES = new Set([
  "start",
  "start-step",
  "text-start",
  "text-delta",
  "text-end",
  "reasoning-start",
  "reasoning-delta",
  "reasoning-end",
  "source-url",
  "source-document",
  "finish-step",
  "finish",
  "error",
  "abort",
]);

function extractSseDelta(rawData: string): { chunk?: UIMessageChunk; textDelta?: string; done?: boolean } {
  const trimmed = rawData.trim();
  if (!trimmed) return {};
  if (trimmed === "[DONE]") return { done: true };

  try {
    const parsed = JSON.parse(trimmed) as Record<string, unknown>;
    if (typeof parsed.type === "string" && UI_CHUNK_TYPES.has(parsed.type)) {
      return { chunk: parsed as UIMessageChunk };
    }

    // OpenAI / Azure OpenAI / Semantic Kernel SSE delta shape
    const choices = Array.isArray(parsed.choices) ? parsed.choices : [];
    const firstChoice = choices[0] as Record<string, unknown> | undefined;
    const deltaObj = firstChoice?.delta as Record<string, unknown> | undefined;
    if (typeof deltaObj?.content === "string") {
      return { textDelta: deltaObj.content };
    }

    const directDelta =
      typeof parsed.delta === "string"
        ? parsed.delta
        : typeof parsed.token === "string"
          ? parsed.token
          : typeof parsed.text === "string"
            ? parsed.text
            : typeof parsed.content === "string"
              ? parsed.content
              : typeof parsed.answer === "string"
                ? parsed.answer
                : undefined;

    if (directDelta !== undefined) {
      return { textDelta: directDelta };
    }
  } catch {
    return { textDelta: rawData };
  }

  return {};
}

function parseGenericSseStream(body: ReadableStream<Uint8Array>): ReadableStream<UIMessageChunk> {
  return createTextChunkStream(async (controller) => {
    const reader = body.getReader();
    const decoder = new TextDecoder();
    const textId = "text-1";
    let buffer = "";
    let startedText = false;
    let sawUiChunks = false;

    const ensureTextStarted = () => {
      if (!startedText) {
        startedText = true;
        controller.enqueue({ type: "start" });
        controller.enqueue({ type: "start-step" });
        controller.enqueue({ type: "text-start", id: textId });
      }
    };

    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trimStart();
          const result = extractSseDelta(payload);

          if (result.done) {
            if (startedText && !sawUiChunks) {
              controller.enqueue({ type: "text-end", id: textId });
              controller.enqueue({ type: "finish-step" });
              controller.enqueue({ type: "finish" });
            }
            return;
          }
          if (result.chunk) {
            sawUiChunks = true;
            controller.enqueue(result.chunk);
          } else if (result.textDelta) {
            ensureTextStarted();
            controller.enqueue({ type: "text-delta", id: textId, delta: result.textDelta });
          }
        }
      }

      buffer += decoder.decode();
      if (buffer.startsWith("data:")) {
        const result = extractSseDelta(buffer.slice(5).trimStart());
        if (result.chunk) {
          sawUiChunks = true;
          controller.enqueue(result.chunk);
        } else if (result.textDelta) {
          ensureTextStarted();
          controller.enqueue({ type: "text-delta", id: textId, delta: result.textDelta });
        }
      }

      if (startedText && !sawUiChunks) {
        controller.enqueue({ type: "text-end", id: textId });
        controller.enqueue({ type: "finish-step" });
        controller.enqueue({ type: "finish" });
      }
    } finally {
      reader.releaseLock();
    }
  });
}

function parsePlainTextStream(body: ReadableStream<Uint8Array>): ReadableStream<UIMessageChunk> {
  return createTextChunkStream(async (controller) => {
    const reader = body.getReader();
    const decoder = new TextDecoder();
    const textId = "text-1";

    controller.enqueue({ type: "start" });
    controller.enqueue({ type: "start-step" });
    controller.enqueue({ type: "text-start", id: textId });

    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        if (chunk) {
          controller.enqueue({ type: "text-delta", id: textId, delta: chunk });
        }
      }

      const trailing = decoder.decode();
      if (trailing) {
        controller.enqueue({ type: "text-delta", id: textId, delta: trailing });
      }

      controller.enqueue({ type: "text-end", id: textId });
      controller.enqueue({ type: "finish-step" });
      controller.enqueue({ type: "finish" });
    } finally {
      reader.releaseLock();
    }
  });
}

async function readErrorMessage(response: Response): Promise<string> {
  const fallback = `Request failed (${response.status} ${response.statusText || "Error"})`;
  try {
    const raw = await response.text();
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      const msg = parsed.detail ?? parsed.message ?? parsed.error ?? parsed.title;
      return typeof msg === "string" && msg.trim() ? msg : fallback;
    } catch {
      return raw.slice(0, 240);
    }
  } catch {
    return fallback;
  }
}

export interface DotNetChatTransportOptions {
  model?: string;
  temperature?: number;
  stream?: boolean;
}

/**
 * Creates a Vercel AI SDK ChatTransport tailored for a .NET + PostgreSQL (pgvector) backend.
 * Sends OpenAI-compatible `{ model, messages: [{ role, content }], temperature, stream }` payloads.
 * Supports:
 * - Standard JSON responses (`choices[0].message.content`, `answer`, `reply`, `response`, `message`, `text`, `sources?`)
 * - Server-Sent Events (`text/event-stream`, including OpenAI-style deltas)
 * - Vercel AI SDK UI Message Streams (`x-vercel-ai-ui-message-stream`)
 * - Plain text HTTP streams (`text/plain`)
 */
export function createDotNetChatTransport(
  apiUrl: string,
  options: DotNetChatTransportOptions = {}
): ChatTransport<UIMessage> {
  const { model = "gpt-4o-mini", temperature = 0.2, stream = false } = options;

  return {
    async sendMessages({ messages, abortSignal, headers, body }) {
      // Convert complete conversation history.
      const chatMessages = messages
        .filter((msg) => msg.id !== "welcome")
        .map((msg) => ({
          role: msg.role,
          content: getMessageText(msg),
        }))
        .filter((msg) => msg.content.trim().length > 0);

      // Send ALL messages, not only the latest user message.
      const payloadMessages = chatMessages;

      console.log("========== SENDING CHAT HISTORY ==========");
      payloadMessages.forEach((msg, index) => {
        console.log(`${index + 1}. ${msg.role}: ${msg.content}`);
      });
      console.log("==========================================");

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(headers instanceof Headers
            ? Object.fromEntries(headers.entries())
            : headers),
        },
        body: JSON.stringify({
          ...(body && typeof body === "object" ? body : {}),
          model,
          messages: payloadMessages,
          temperature,
          stream,
        }),
        signal: abortSignal,
      });

      if (!response.ok) {
        throw new Error(await readErrorMessage(response));
      }

      if (!response.body) {
        throw new Error("Empty response body from backend.");
      }

      const contentType = (response.headers.get("content-type") ?? "").toLowerCase();
      const isUiMessageStream = response.headers.has("x-vercel-ai-ui-message-stream");

      if (isUiMessageStream) {
        return parseJsonEventStream({
          stream: response.body,
          schema: uiMessageChunkSchema,
        }).pipeThrough(
          new TransformStream({
            transform(chunk, controller) {
              if (!chunk.success) throw chunk.error;
              controller.enqueue(chunk.value);
            },
          })
        );
      }

      if (contentType.includes("text/event-stream")) {
        return parseGenericSseStream(response.body);
      }

      if (contentType.includes("application/json")) {
        const json = (await response.json()) as unknown;
        const { text, sources } = extractJsonReply(json);

        return createTextChunkStream(async (controller) => {
          enqueueTextMessage(
            controller,
            text || "No response received from the assistant.",
            sources
          );
        });
      }

      return parsePlainTextStream(response.body);
    },

    async reconnectToStream() {
      return null;
    },
  };
}
