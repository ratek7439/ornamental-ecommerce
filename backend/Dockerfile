# Backend Dockerfile for the Node/Express API
FROM node:18-alpine

# Set working directory inside the container
WORKDIR /app

# Install dependencies first to leverage Docker cache
COPY package*.json ./
RUN npm ci --only=production || npm install --production

# Copy the rest of the backend source code
COPY . .

# Expose the API port
EXPOSE 5000

# Default port (MONGO_URI is injected via docker-compose)
ENV PORT=5000

# Start the API
CMD ["npm", "start"]

