FROM node:14-alpine AS builder
ENV NODE_ENV production

WORKDIR /app

COPY package*.json .
RUN npm i

COPY . .

RUN npm run build

RUN npm install -g serve

EXPOSE 3000

CMD serve -s build
