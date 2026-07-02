# Use a lightweight Node.js image
FROM node:20-alpine

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to leverage Docker's layer caching
COPY package*.json ./
#ENTRYPOINT ["tail", "-f", "/dev/null"]
# Install project dependencies
RUN npm install

# Expose the port the Angular app runs on
EXPOSE 4200

# Command to start the development server
CMD ["npx", "ng", "serve", "--host", "0.0.0.0", "--poll", "2000"]
#ENTRYPOINT ["tail", "-f", "/dev/null"]