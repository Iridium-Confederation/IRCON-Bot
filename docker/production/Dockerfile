FROM node:22-alpine

RUN apk update && apk upgrade --no-cache && apk add --no-cache ca-certificates git python3 make g++

RUN npm install -g npm@11.21.3

WORKDIR /seed
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY docker/production/start.sh /start.sh
COPY docker/production/wait-for-egress.js /wait-for-egress.js
RUN chmod +x /start.sh
WORKDIR /bot
CMD ["/bin/sh", "-c", "node /wait-for-egress.js && exec /start.sh"]
