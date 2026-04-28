FROM node:20-alpine AS deps
WORKDIR /opt/app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:20-alpine AS build
WORKDIR /opt/app
ENV NODE_ENV=production
COPY --from=deps /opt/app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runtime
WORKDIR /opt/app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=1337
COPY --from=deps /opt/app/node_modules ./node_modules
COPY --from=build /opt/app ./
EXPOSE 1337
CMD ["npm", "run", "start"]
