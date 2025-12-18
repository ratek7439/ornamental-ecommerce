# Frontend Dockerfile to serve static assets via Nginx
FROM nginx:1.27-alpine

# Replace the default site config with our own simple static server
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the static frontend (HTML/CSS/JS/images)
COPY . /usr/share/nginx/html

# Expose the HTTP port
EXPOSE 80

# Run Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]

