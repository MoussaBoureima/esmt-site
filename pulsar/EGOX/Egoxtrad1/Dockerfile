FROM node:20 AS base

RUN mkdir -p /usr/app/egoxweb-v2
WORKDIR /usr/app/egoxweb-v2

RUN npm i -g pnpm
COPY package.json pnpm-lock.yaml ./

RUN pnpm install

COPY . .
RUN pnpm build

FROM node:20-alpine AS release
WORKDIR /usr/app/egoxweb-v2
RUN npm i -g pnpm

COPY --from=base /usr/app/egoxweb-v2/node_modules ./node_modules
COPY --from=base /usr/app/egoxweb-v2/package.json ./package.json
COPY --from=base /usr/app/egoxweb-v2/.next ./.next

EXPOSE 3000

ENV NEXT_PUBLIC_GOOGLE_MAPS_KEY=AIzaSyDUlB7wj38sDsfdf5QBcvEF5qDtPnaszBs

CMD ["pnpm", "start"]