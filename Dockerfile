# Use an official Node.js runtime as the base image
FROM node:lts-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to leverage Docker's build cache
COPY package.json package-lock.json ./

# Install project dependencies
RUN npm ci

# Copy the rest of your application's source code
COPY . .

# Run the build command
RUN npm run build

# Expose the port your application will run on (if applicable)
EXPOSE 5173

# Specify the command to run when the container starts
CMD ["npm", "start"] # Or a specific command to serve the built application