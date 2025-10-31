FROM node:20-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && corepack prepare pnpm@9.0.0 --activate && pnpm i --frozen-lockfile || true
COPY . .
RUN pnpm build || true
EXPOSE 1337
CMD ["pnpm","start"]
