import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useChat } from "@ai-sdk/react";
import type { UIMessage } from "ai";
import { createDotNetChatTransport, getMessageText } from "../lib/chatTransport";
import ChatMarkdown from "./ChatMarkdown";

interface AiAgentDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  apiUrl?: string;
}

const INITIAL_MESSAGES: UIMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    parts: [
      {
        type: "text",
        text: "Hi! I’m your Brookfield Residential AI Agent. Ask me about our 50+ communities, quick move-in homes, or The Way Home Sales Event.",
      },
    ],
  },
];

export default function AiAgentDrawer({ isOpen, onClose, apiUrl }: AiAgentDrawerProps) {
  const endpoint =
    apiUrl ||
    import.meta.env.VITE_CHAT_API_URL ||
    "https://brookfieldwebagent.avant-garde.ventures/api/test/ragworkflow-website";
  const model = import.meta.env.VITE_CHAT_MODEL || "gpt-4o-mini";
  const rawTemp = import.meta.env.VITE_CHAT_TEMPERATURE?.trim();
  const parsedTemp = rawTemp ? Number(rawTemp) : NaN;
  const temperature = Number.isFinite(parsedTemp) ? parsedTemp : 0.2;
  const stream = import.meta.env.VITE_CHAT_STREAM === "true";

  const transport = useMemo(
    () => createDotNetChatTransport(endpoint, { model, temperature, stream }),
    [endpoint, model, temperature, stream]
  );

  const { messages, sendMessage, status, error, stop, regenerate, clearError, setMessages } = useChat({
    transport,
    messages: INITIAL_MESSAGES,
  });

  const [input, setInput] = useState<string>("");
  const listRef = useRef<HTMLDivElement | null>(null);

  const isBusy = status === "submitted" || status === "streaming";
  const lastMessage = messages[messages.length - 1];
  const lastMessageHasText = lastMessage ? getMessageText(lastMessage).trim().length > 0 : false;
  const showThinkingBubble =
    status === "submitted" || (status === "streaming" && lastMessage?.role === "assistant" && !lastMessageHasText);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, status, isOpen]);

  const submitPrompt = async (text: string) => {
    const clean = text.trim();
    if (!clean || isBusy) return;
    if (error) clearError();
    await sendMessage({ text: clean });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isBusy) {
      void stop();
      return;
    }
    const clean = input.trim();
    if (!clean) return;
    setInput("");
    void submitPrompt(clean);
  };

  const handleReset = () => {
    void stop();
    clearError();
    setMessages(INITIAL_MESSAGES);
  };

  return (
    <aside
      className={`ai-panel ${isOpen ? "is-open" : ""}`}
      aria-hidden={!isOpen}
      aria-label="AI Agent Assistant"
    >
      <div className="drawer__head">
        <div className="ai-drawer__brand">
          <img src="/images/Ai_Agent.png" alt="AI Agent" width="40" height="40" />
          <div>
            <span className="drawer__eyebrow">Brookfield Assistant</span>
            <h4 className="drawer__title">AI Agent</h4>
          </div>
        </div>
        <div className="ai-drawer__actions">
          {messages.length > 1 && (
            <button
              type="button"
              className="ai-drawer__reset"
              onClick={handleReset}
              aria-label="Start new chat"
              title="New chat"
            >
              New
            </button>
          )}
          <button type="button" className="drawer__close" onClick={onClose} aria-label="Close AI Agent">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <div className="ai-chat__messages" ref={listRef}>
        {messages.map((m) => {
          const text = getMessageText(m);
          const sources = m.parts.filter(
            (part): part is Extract<UIMessage["parts"][number], { type: "source-url" | "source-document" }> =>
              part.type === "source-url" || part.type === "source-document"
          );

          if (m.role === "assistant" && !text && sources.length === 0) {
            return null;
          }

          return (
            <div key={m.id} className={`ai-msg ${m.role === "user" ? "ai-msg--user" : "ai-msg--bot"}`}>
              <ChatMarkdown content={text} />
              {sources.length > 0 && (
                <div className="ai-msg__sources" aria-label="Sources">
                  {sources.map((src) =>
                    src.type === "source-url" ? (
                      <a
                        key={src.sourceId}
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        className="ai-source-pill"
                      >
                        {src.title || src.url}
                      </a>
                    ) : (
                      <span key={src.sourceId} className="ai-source-pill">
                        {src.title}
                      </span>
                    )
                  )}
                </div>
              )}
            </div>
          );
        })}

        {showThinkingBubble && (
          <div className="ai-msg ai-msg--bot ai-msg--typing" aria-label="Assistant is typing">
            <span className="ai-typing-dot" />
            <span className="ai-typing-dot" />
            <span className="ai-typing-dot" />
          </div>
        )}

        {error && (
          <div className="ai-chat__error" role="alert">
            <span>{error.message || "Unable to reach the assistant backend."}</span>
            <button
              type="button"
              className="ai-chat__retry"
              onClick={() => {
                clearError();
                void regenerate();
              }}
            >
              Retry
            </button>
          </div>
        )}
      </div>

      <form className="ai-chat__form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="ai-chat__input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about cities, floor plans, or promos..."
          aria-label="Ask AI Agent"
          autoComplete="off"
        />
        <button
          type="submit"
          className={`btn ${isBusy ? "btn--dark" : "btn--primary"} ai-chat__send`}
          disabled={!isBusy && !input.trim()}
          aria-label={isBusy ? "Stop response" : "Send message"}
        >
          {isBusy ? "Stop" : "Send"}
        </button>
      </form>
    </aside>
  );
}
