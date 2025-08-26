FROM node:24-alpine AS builder

WORKDIR /app

COPY package.json .
RUN npm install
COPY . .

COPY .env .env

RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html

COPY env.sh /docker-entrypoint.d/env.sh
RUN chmod +x /docker-entrypoint.d/env.sh

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]