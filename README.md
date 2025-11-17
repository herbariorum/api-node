# 🚀 API Node.js com Docker

Esta é uma API simples construída com Express.js e empacotada com Docker para ambientes de desenvolvimento e produção.

## 📦 Funcionalidades

- Endpoint raiz: `GET /` retorna uma mensagem de boas-vindas
- Configuração com Docker e Docker Compose
- Suporte a variáveis de ambiente via `.env`
- Hot reload com `nodemon` no ambiente de desenvolvimento
- Healthcheck configurado para produção

## 🛠️ Tecnologias

- Node.js
- Express.js
- Docker
- Docker Compose
- Nodemon (desenvolvimento)

## 📁 Estrutura de pastas

api-node/ 
├── app/ │   
    └── app.js 
├── Dockerfile.dev 
├── Dockerfile.prod 
├── docker-compose.dev.yml 
├── docker-compose.prod.yml 
├── package.json └── .env

## ⚙️ Como rodar

### 🔧 Desenvolvimento

```bash
docker compose -f docker-compose.dev.yml up -d

### 🔧 Produção
docker compose -f docker-compose.prod.yml up -d

### Endpoint
GET http://localhost:3000/

#### Retorno
    {'Seja bem vindo'}

### Publicar no docker
docker login
docker tag api-node-node eliasdev/api-node:latest
docker push eliasdev/api-node:latest

### Licença
Este projeto está sob a licença MIT.