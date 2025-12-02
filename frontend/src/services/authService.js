import { api, requestConfig } from '../utils/config'


// Register an user
const register = async (data) => {
    const config = requestConfig("POST", data)



    const res = await fetch(api + "/users/register", config)
        .then((res) => res.json()
            .catch((err) => {
                console.log(err);
                return { errors: ["Erro ao conectar com o servidor."] };
            }));

    // Verifica se há erros na resposta
    if (res.errors) {
        return { errors: res.errors };
    }

    // Salva apenas se tiver token (sucesso)
    if (res.token) {
        localStorage.setItem("user", JSON.stringify(res));
    }


    return res;

}

// Logout an user
const logout = () => {
    localStorage.removeItem("user")
}


// Sign in an user
const login = async (data) => {

    const config = requestConfig("POST", data)


    const res = await fetch(api + "/users/login", config)
        .then((res) => res.json())
        .catch((err) => {
            console.log(err);
            return {
                errors: ["Erro ao conectar com o servidor."]
            }

        });


    // Verifica se há erros na resposta
    if (res.errors) {
        return { errors: res.errors };
    }

    // Salva apenas se tiver token (sucesso)
    if (res.token) {
        localStorage.setItem("user", JSON.stringify(res));
    }

    return res;

}

const authService = {
    register,
    logout,
    login
};

export default authService;