FROM nginx:1.29-alpine
COPY default.conf /etc/nginx/conf.d/default.conf
COPY index.html privacy.html 404.html page.css favicon.ico favicon.svg apple-touch-icon.png /usr/share/nginx/html/
COPY img /usr/share/nginx/html/img
COPY fonts /usr/share/nginx/html/fonts
EXPOSE 80
