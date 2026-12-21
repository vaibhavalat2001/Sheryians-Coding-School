# Stage 1: stages convert typescript => javaScript

FROM node:24-alpine AS convert

WORKDIR /compose-app

COPY ./package*.json .

RUN npm install

COPY . .

RUN npm run build


# Stage 2: production stage

FROM node:24-alpine AS production

WORKDIR /app

COPY --from=convert ./compose-app/package*.json .

# clean install
RUN npm ci --omit=dev

COPY --from=convert ./compose-app/dist ./dist

CMD [ "node", "./dist/server.js" ]


