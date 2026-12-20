# Stage 1:
FROM node:22-slim AS build

WORKDIR /app

COPY ./package.json .
COPY ./package-lock.json .

RUN npm install

COPY . .

# Stage 2:
# distroless can't do live reload
FROM gcr.io/distroless/nodejs22-debian12    

WORKDIR /app

COPY --from=build /app .

CMD ["/app/src/server.ts"]

