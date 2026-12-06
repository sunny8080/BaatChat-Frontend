# This dockerfile will be used for production build purpose
# Stage 1 - Build the react application
FROM node:26-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Build-time environment variables
ARG VITE_BED_URL
ARG VITE_FED_URL
ARG VITE_BED_API_URL
ARG VITE_NODE_ENV
ARG VITE_GOOGLE_CLIENT_ID
ARG VITE_UPLOAD_FILE_SIZE
ARG VITE_VIDEO_UPLOAD_FILE_SIZE
ARG VITE_SITE_EMAIL

ENV VITE_BED_URL=$VITE_BED_URL
ENV VITE_FED_URL=$VITE_FED_URL
ENV VITE_BED_API_URL=$VITE_BED_API_URL
ENV VITE_NODE_ENV=$VITE_NODE_ENV
ENV VITE_GOOGLE_CLIENT_ID=$VITE_GOOGLE_CLIENT_ID
ENV VITE_UPLOAD_FILE_SIZE=$VITE_UPLOAD_FILE_SIZE
ENV VITE_VIDEO_UPLOAD_FILE_SIZE=$VITE_VIDEO_UPLOAD_FILE_SIZE
ENV VITE_SITE_EMAIL=$VITE_SITE_EMAIL

RUN npm run build

# Stage 2 - serve the static built files with Nginx
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
