FROM nginx:alpine-slim
LABEL authors="Roman G."

COPY dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf