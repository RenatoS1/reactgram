const { body } = require("express-validator");

// Middleware que valida os dados da foto antes de salvar no banco
const photoInsetValidation = () => {
    return [
        // Validação do campo "title" (título)
        body('title')
            // Verifica se o campo não é igual a "undefined" (string)
            .not()
            .equals("undefined")
            .withMessage("O título é obrigatório.")
            
            // Verifica se é uma string (texto)
            .isString()
            .withMessage("O título é obrigatório.")
            
            // Verifica se tem no mínimo 3 caracteres
            .isLength({ min: 3 })
            .withMessage("O título deve ter no mínimo 3 caracteres."),

        // Validação do campo "image" (imagem)
        body('image').custom((value, { req }) => {
            // Verifica se foi enviado um arquivo
            // O multer coloca o arquivo em req.file
            if (!req.file) {
                // Se não foi enviado arquivo, lança um erro
                throw new Error("A imagem é obrigatória.");
            }
            // Se foi enviado arquivo, validação passou
            return true;
        })
    ]
}

const photoUpdateValidation = () => {
    return [
        // Validação do campo "title" (título)
        body('title')
            // Verifica se o campo não é igual a "undefined" (string)
            .not()
            .equals("undefined")
            .withMessage("O título é obrigatório.")
            
            // Verifica se é uma string (texto)
            .isString()
            .withMessage("O título é obrigatório.")
            
            // Verifica se tem no mínimo 3 caracteres
            .isLength({ min: 3 })
            .withMessage("O título deve ter no mínimo 3 caracteres.")
    ]
}

const commentValidation = () => {
    return [
        // Validação do campo "comment" (comentário)
        body('comment')
            
            // Verifica se é uma string (texto)
            .isString()
            .withMessage("O comentário é obrigatório.")
    ]
}
// Exporta a função de validação
module.exports = {
    photoInsetValidation,
    photoUpdateValidation,
    commentValidation
};