FROM node:18.18-alpine
WORKDIR /car-dealership-app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["npm", "start"]
