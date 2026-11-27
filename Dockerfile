FROM node:22-alpine AS front_dev

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

FROM front_dev AS front_build

ARG VITE_API_URL=http://localhost:8000
ENV VITE_API_URL=${VITE_API_URL}

RUN npx vite build

FROM nginx:stable-alpine AS front_prod

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=front_build /app/dist /usr/share/nginx/html
