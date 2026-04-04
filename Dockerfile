FROM --platform=linux/amd64 nginx:alpine
COPY site/ /usr/share/nginx/html/
