# Build stage
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
ENV NODE_ENV=production
RUN npm run build

# Production stage
FROM node:20-alpine
WORKDIR /app

RUN apk add --no-cache dumb-init
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package*.json ./
COPY --from=build /app/config ./config
COPY --from=build /app/src ./src
COPY --from=build /app/public ./public
COPY --from=build /app/build ./build

ENV NODE_ENV=production
EXPOSE 1337

VOLUME ["/app/public/uploads"]
VOLUME ["/app/.tmp"]

USER node
ENTRYPOINT ["dumb-init", "node", "node_modules/.bin/strapi", "start"]
