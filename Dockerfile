# Base image
FROM node:18-alpine

# Working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy all files
COPY . .

# Expose port (Vite default: 5173)
EXPOSE 5173

# Start command
CMD ["npm", "run", "build"]
