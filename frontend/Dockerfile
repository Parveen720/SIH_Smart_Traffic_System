# ---- Base ----
FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci

# ---- Development ----
FROM base AS dev
COPY . .
CMD ["npm", "run", "dev"]

# ---- Production Build ----
FROM base AS build
COPY . .
RUN npm run build

# ---- Nginx ----
FROM nginx:stable-alpine AS prod
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
