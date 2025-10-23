# denoland/deno:alpine-2.0.2 (this dependency didnt work so i choose node)
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

CMD ["npm", "run", "dev", "--", "--host"]


# FROM denoland/deno:alpine-2.0.2

# WORKDIR /app

# COPY package.json .

# RUN DENO_FUTURE=1 deno install

# COPY . .

# CMD [ "run", "dev", "--host"]