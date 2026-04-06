FROM --platform=linux/amd64 nginx:1.27-alpine
COPY site/ /usr/share/nginx/html/
