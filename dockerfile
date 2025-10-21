
FROM mcr.microsoft.com/playwright:v1.56.0-jammy

WORKDIR /tests

COPY package*.json ./
RUN npm ci

COPY tests ./tests

CMD ["npx", "playwright", "test", "--reporter=list"]
