# Stage 1: Build the SvelteKit application
FROM node:lts-alpine AS builder
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Build the SvelteKit application for production
COPY . .
RUN npm run build
RUN npm prune --production

# Stage 2: Create the final runtime image
FROM node:lts-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy only the necessary files from the builder stage
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/build ./build

# Set the port environment variable
ENV PORT=3000

# Expose the port SvelteKit will run on
EXPOSE 3000

# Command to run the SvelteKit application
CMD ["node", "build"]