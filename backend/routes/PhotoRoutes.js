const express = require('express');
const router = express.Router();

// Importa as funções do controller que lidam com a lógica das fotos
const { insertPhoto, deletePhoto, getAllPhotos, getUserPhotos, getPhotoById, updatePhoto, likePhoto, commentPhoto, searchPhotos } = require('../controllers/PhotoController');

// Importa os middlewares necessários
const { photoInsetValidation, photoUpdateValidation, commentValidation } = require('../middlewares/photoValidation'); // Valida os dados da foto
const authGuard = require('../middlewares/authGuard');                      // Verifica se o usuário está autenticado
const validate = require('../middlewares/handleValidation');                // Processa os erros de validação
const { imageUpload } = require('../middlewares/imageUpload');              // Faz upload da imagem

// ROTA: Inserir uma nova foto
// POST /api/photos/
router.post(
    "/",                                  // Caminho da rota
    authGuard,                            // 1º: Verifica se está autenticado (tem token válido)
    imageUpload.single("image"),          // 2º: Faz upload da imagem (campo "image")
    photoInsetValidation(),               // 3º: Valida título e imagem
    validate,                             // 4º: Processa os erros de validação
    insertPhoto                           // 5º: Se passou por tudo, executa a função insertPhoto
);

// ROTA: Deletar uma foto
// DELETE /api/photos/:id
router.delete(
    "/:id",                               // Caminho da rota com parâmetro ID
    authGuard,                            // 1º: Verifica se está autenticado
    deletePhoto                           // 2º: Executa a função deletePhoto
);

router.get("/", authGuard, getAllPhotos)

router.get("/user/:id", authGuard, getUserPhotos)

router.get("/search", authGuard, searchPhotos)

router.get("/:id", authGuard, getPhotoById)

router.put("/:id", authGuard, photoUpdateValidation(), validate, updatePhoto)

router.put("/like/:id", authGuard, likePhoto)

router.put("/comment/:id", authGuard, commentValidation(), validate, commentPhoto)


// Exporta as rotas para serem usadas no app principal
module.exports = router;