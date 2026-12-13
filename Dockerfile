# Stage 1: Build the Vite + React app
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json vite.config.js index.html ./
COPY public ./public
COPY src ./src

ARG VITE_CHAT_API_URL=/api/test/ragworkflow-website
ARG VITE_CHAT_MODEL=gpt-4o-mini
ARG VITE_CHAT_TEMPERATURE=0.2
ARG VITE_CHAT_STREAM=false

ENV VITE_CHAT_API_URL=$VITE_CHAT_API_URL \
    VITE_CHAT_MODEL=$VITE_CHAT_MODEL \
    VITE_CHAT_TEMPERATURE=$VITE_CHAT_TEMPERATURE \
    VITE_CHAT_STREAM=$VITE_CHAT_STREAM

RUN npm run build

# Stage 2: Serve static bundle with Nginx
FROM nginx:1.27-alpine AS runner

ENV API_UPSTREAM=https://backendbrookfieldwebagent.avant-garde.ventures \
    NGINX_ENVSUBST_FILTER=API_UPSTREAM

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
