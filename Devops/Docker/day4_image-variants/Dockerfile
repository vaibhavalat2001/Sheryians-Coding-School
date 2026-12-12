# Stage 1:
FROM node:22-slim AS build

WORKDIR /app

COPY . .

RUN npm install


# Stage 2:
FROM gcr.io/distroless/nodejs22-debian12

WORKDIR /app

COPY --from=build /app .

CMD [ "npm", "run", "dev" ]

