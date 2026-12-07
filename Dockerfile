FROM node:22-alpine AS build

LABEL maintainer="example@google.com"

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

RUN npm install -g http-server

COPY ./version.txt /app/version.txt

EXPOSE 3005
CMD ["http-server", "dist", "-p", "3005"]
 