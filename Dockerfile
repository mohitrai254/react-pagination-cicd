# Stage 1: build the React app using Node.js
FROM node:20-alpine AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package manifests first, install dependencies, then copy the full source
# This allows docker layer caching: dependencies are only reinstalled when package files change.
COPY package.json package-lock.json ./
RUN npm ci

# Copy app source code and build it
COPY . .
RUN npm run build

# Stage 2: serve the production build with nginx
FROM nginx:stable-alpine

# Copy the build output from the previous stage into nginx's static folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 to the host
EXPOSE 80

# Run nginx in the foreground so the container stays alive
CMD ["nginx", "-g", "daemon off;"]
