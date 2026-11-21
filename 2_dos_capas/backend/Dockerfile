FROM node:24.21-alpine3.24

WORKDIR /app

USER root

COPY . .

RUN npm ci

EXPOSE 3000

CMD ["npm", "start"]