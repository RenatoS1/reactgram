const User = require("../models/User");
const jwt = require("jsonwebtoken");
const jwtSecret = process.env.JWT_SECRET; // Pega a chave secreta do arquivo .env

// Middleware que protege rotas verificando se o usuário está autenticado
const authGuard = async (req, res, next) => {
    
    // Pega o header "Authorization" da requisição
    // Exemplo: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    const authHeader = req.headers["authorization"];
    
    // Divide o header em duas partes e pega só o token (a segunda parte)
    // "Bearer TOKEN" -> ["Bearer", "TOKEN"] -> pega TOKEN
    const token = authHeader && authHeader.split(" ")[1];

    // Verifica se o token existe no header
    if (!token) {
        // Se não tem token, retorna erro 401 (Não autorizado)
        return res.status(401).json({errors: ["Acesso negado!"]});
    }

    // Tenta verificar se o token é válido
    try {
        // Verifica o token usando a chave secreta
        // Se for válido, retorna os dados que foram codificados no token (o ID do usuário)
        const verified = jwt.verify(token, jwtSecret)

        // Busca o usuário no banco de dados usando o ID que está no token
        // .select("-password") significa: busca todos os dados EXCETO a senha
        req.user = await User.findById(verified.id).select("-password")

        // Se chegou até aqui, está tudo ok! Passa para o próximo middleware/controller
        next()
        
    } catch (error) {
        // Se o token for inválido, expirado ou adulterado, cai aqui
        res.status(401).json({errors: ["Token inválido."]});
    }
};

// Exporta o middleware para ser usado nas rotas
module.exports = authGuard;