# Stage 1: convert typescript => javascript
FROM node:24-slim AS builder

WORKDIR /app

COPY ./package*.json .

RUN npm install

COPY . .

RUN npm run build


# Stage 2: 
FROM node:24-alpine

WORKDIR /app

COPY --from=builder ./app/package*.json .

RUN npm ci --omit=dev

COPY --from=builder ./app/dist ./dist

CMD [ "node", "./dist/server.js" ]