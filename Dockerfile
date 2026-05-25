FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install --production

COPY server.js ./
COPY public/ ./public/

RUN mkdir -p /app/data

VOLUME ["/app/data"]

EXPOSE 3030

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s \
  CMD wget -qO- http://localhost:3030/health || exit 1

CMD ["node", "server.js"]
