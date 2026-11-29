FROM nginx:1.27-alpine
# nginx's default mime.types already serves .js as application/javascript (needed for ES modules).
# .webmanifest is not in that list, so add it.
RUN sed -i 's#application/manifest+json *webmanifest;##; s#}$#    application/manifest+json webmanifest;\n}#' /etc/nginx/mime.types
COPY index.html /usr/share/nginx/html/index.html
COPY sw.js /usr/share/nginx/html/sw.js
COPY manifest.webmanifest /usr/share/nginx/html/manifest.webmanifest
COPY assets /usr/share/nginx/html/assets
COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js
COPY data /usr/share/nginx/html/data
EXPOSE 80
