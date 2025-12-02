const Photo = require("../models/Photo")
const User = require("../models/User")

// Inserir uma foto no banco de dados com o usuário relacionado a ela
const insertPhoto = async (req, res) => {
    // Pega o título que vem do corpo da requisição
    const { title } = req.body
    
    // Pega o nome do arquivo de imagem que foi feito upload (o multer salva em req.file)
    const image = req.file.filename

    // Pega os dados do usuário autenticado que está fazendo a requisição
    // O middleware authGuard coloca o usuário em req.user
    const reqUser = req.user;
    
    // Busca o usuário completo no banco de dados pelo ID
    const user = await User.findById(reqUser._id);

    // Cria uma nova foto no banco de dados com os dados fornecidos
    const newPhoto = await Photo.create({
        title,              // Título da foto
        image,              // Nome do arquivo de imagem
        userId: user._id,   // ID do usuário que criou a foto
        userName: user.name // Nome do usuário que criou a foto
    });

    // Verifica se houve algum problema ao criar a foto
    if (!newPhoto) {
        res.status(422).json({ errors: ["Houve um problema, por favor tente novamente mais tarde."] })
        return // Interrompe a execução aqui se houve erro
    }

    // Se deu tudo certo, retorna a foto criada com status 201 (Created)
    res.status(201).json(newPhoto)
}

// Remover uma foto do banco de dados
const deletePhoto = async (req, res) => {
    // Pega o ID da foto que vem da URL (ex: /photos/123)
    const { id } = req.params

    // Pega os dados do usuário autenticado
    const reqUser = req.user

    try {
        // Busca a foto no banco de dados pelo ID
        const photo = await Photo.findById(id)

        // Verifica se a foto existe no banco de dados
        if (!photo) {
            res.status(404).json({ errors: ["Foto não encontrada."] })
            return // Se não existe, para aqui
        }

        // Verifica se a foto pertence ao usuário que está tentando deletar
        // Isso impede que um usuário delete fotos de outros usuários
        if (!photo.userId.equals(reqUser._id)) {
            res.status(422).json({ errors: ["Ocorreu um erro, por favor tente novamente mais tarde."] })
            return // Se não pertence, para aqui
        }

        // Remove a foto do banco de dados
        await Photo.findByIdAndDelete(photo._id)

        // Retorna sucesso com o ID da foto removida
        res.status(200).json({ id: photo._id, message: "Foto removida com sucesso." })
        
    } catch (error) {
        // Se houve algum erro (ex: ID inválido), retorna erro 404
        res.status(404).json({ errors: ["Foto não encontrada."] })
        return
    }
}

// Obter todas as fotos
const getAllPhotos = async (req, res) => {
    const photos = await Photo.find({}).sort([["createdAt", -1]]).exec(); // Ordena da mais recente para a mais antiga
    return res.status(200).json(photos);
}

// Obter fotos do usuário autenticado
const getUserPhotos = async(req, res) => {

    const {id} = req.params
    
    const photos = await Photo.find({userId: id})
        .sort([["createdAt", -1]])
        .exec();

    return res.status(200).json(photos);
}

// Obter foto por ID
const getPhotoById = async (req, res) => {
    
    // Pega o ID que vem da URL (ex: /photos/123abc)
    const { id } = req.params

    try {
        // Busca a foto no banco de dados pelo ID
        const photo = await Photo.findById(id)

        // Verifica se a foto existe
        if (!photo) {
            res.status(404).json({ errors: ["Foto não encontrada."] })
            return
        }

        // Retorna a foto encontrada
        res.status(200).json(photo)
        
    } catch (error) {
        // Se o ID for inválido (formato errado), cai aqui
        res.status(404).json({ errors: ["Foto não encontrada."] })
        return
    }
}

// Atualizar a foto
const updatePhoto = async (req, res) => {
    
    const { id } = req.params
    const { title } = req.body

    const reqUser = req.user

    const photo = await Photo.findById(id)

    // Se a foto não existir
    if (!photo) {
        res.status(404).json({ errors: ["Foto não encontrada."] })
        return
    }

    // Verifica se a foto pertence ao usuário que está tentando atualizar
    if (!photo.userId.equals(reqUser._id)) {
        res.status(422).json({ errors: ["Ocorreu um erro, por favor tente novamente mais tarde."] })
        return // Se não pertence, para aqui
    }

    // Atualiza o título da foto se foi fornecido
    if (title) {
        photo.title = title
    }

    await photo.save()

    res.status(200).json({ photo, message: "Foto atualizada com sucesso." })


}

// Like na foto
const likePhoto = async (req, res) => {

    const { id } = req.params
    const reqUser = req.user

    const photo = await Photo.findById(id)

    // Se a foto não existir
    if (!photo) {
        res.status(404).json({ errors: ["Foto não encontrada."] })
        return
    }

    // Verifica se o usuário já deu like na foto
    if (photo.likes.includes(reqUser._id)) {
        res.status(422).json({ errors: ["Você já curtiu essa foto."] })
        return
    }

    // Adiciona o ID do usuário na lista de likes da foto
    photo.likes.push(reqUser._id)

    await photo.save()

    res.status(200).json({ photoId: id, userId: reqUser._id, message: "Foto curtida com sucesso." })
}

// Funcionalidade de comentario
const commentPhoto = async (req, res) => {

    const { id } = req.params
    const { comment } = req.body

    const reqUser = req.user

    const user = await User.findById(reqUser._id)

    const photo = await Photo.findById(id)

    // Se a foto não existir
    if (!photo) {
        res.status(404).json({ errors: ["Foto não encontrada."] })
        return
    }

    // Cria o comentário
    const userComment = {
        comment,
        userId: user._id,
        userName: user.name,
        userImage: user.profileImage
    }

    // Adiciona o comentário na foto
    photo.comments.push(userComment)

    await photo.save()

    res.status(200).json({ comment: userComment, message: "Comentário adicionado com sucesso." })
}


// Buscar fotos
const searchPhotos = async (req, res) => {
    const { q } = req.query

    const photos = await Photo.find({ 
        title: { $regex: q, $options: "i" } // Busca com regex, "i" para case insensitive
    }).sort([["createdAt", -1]])

    res.status(200).json(photos)
}

// Exporta as funções para serem usadas nas rotas
module.exports = {
    insertPhoto,
    deletePhoto,
    getAllPhotos,
    getUserPhotos,
    getPhotoById,
    updatePhoto,
    likePhoto,
    commentPhoto,
    searchPhotos
}