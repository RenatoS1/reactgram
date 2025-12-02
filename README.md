# ReactGram 📸

Rede social de fotos desenvolvida com React, Redux e Node.js

## 🚀 Tecnologias

### Frontend
- React + Vite
- Redux Toolkit
- React Router
- Axios

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Multer (upload de imagens)
- Bcrypt

## 📁 Estrutura do Projeto
```
12_REACTGRAM/
├── front-end/     # Aplicação React
└── back-end/      # API Node.js
```

## 📦 Instalação

### 1. Backend
```bash
cd back-end
npm install
```

Crie um arquivo `.env` na pasta `back-end`:
```
PORT=5000
DB_USER=seu_usuario_mongodb
DB_PASS=sua_senha_mongodb
JWT_SECRET=seu_secret_aqui
```

Inicie o servidor:
```bash
npm run server
```

O backend estará rodando em `http://localhost:5000`

### 2. Frontend
```bash
cd front-end
npm install
```

Configure a URL da API em `src/utils/config.js`:
```javascript
export const api = "http://localhost:5000/api"
```

Inicie o frontend:
```bash
npm run dev
```

O frontend estará rodando em `http://localhost:5173`

## ✨ Funcionalidades

- ✅ Registro e autenticação de usuários
- ✅ Upload de fotos com título
- ✅ Feed de fotos
- ✅ Perfil de usuário
- ✅ Editar perfil e bio
- ✅ Like em fotos
- ✅ Comentários em fotos
- ✅ Buscar fotos por título
- ✅ Excluir e editar próprias fotos

## 🎨 Preview

[Adicione screenshots aqui]

## 👨‍💻 Autor

[Renato Sena Cantuario]

## 📄 Licença

Este projeto está sob a licença MIT.