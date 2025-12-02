const mongoose = require("mongoose")
const { Schema } = mongoose

// Define o schema (estrutura) de como uma foto será salva no banco de dados
const photoSchema = new Schema({
    // Nome do arquivo da imagem
    image: String,
    
    // Título/descrição da foto
    title: String,
    
    // Array com IDs dos usuários que curtiram a foto
    likes: Array,
    
    // Array com os comentários da foto
    comments: Array,
    
    // ID do usuário que criou a foto (referência ao model User)
    userId: mongoose.ObjectId,
    
    // Nome do usuário que criou a foto (para não precisar buscar sempre)
    userName: String,
}, {
    // Adiciona automaticamente os campos createdAt e updatedAt
    timestamps: true
})

// Cria o model "Photo" baseado no schema
const Photo = mongoose.model("Photo", photoSchema)

// Exporta o model para ser usado nos controllers
module.exports = Photo