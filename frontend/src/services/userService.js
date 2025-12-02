import { api, requestConfig } from "../utils/config";

// Get user details
const profile = async (data, token) => {
    const config = requestConfig("GET", data, token)

    try {
        const res = await fetch(api + "/users/profile", config)
            .then((res) => res.json())
            .catch((err) => err)

        return res;
    } catch (error) {
        console.log(error);
        
    }
};

// Update user datails
const updateProfile = async (data, token) => {

    const config = requestConfig("PUT", data, token, true);

    try {
        const res = await fetch(api + "/users/", config);
        const jsonData = await res.json();

        if (jsonData.errors) {
            return { errors: jsonData.errors }
        }
        
        return jsonData
    
    } catch (error) {
        console.log(error);
        return { errors: ["Erro ao atualizar perfil."] };
    }
};

// Get user details
const getUserDetails = async (id) => {
    const config = requestConfig("GET");

    try {
        const res = await fetch(api + "/users/" + id, config)
            .then((res) => res.json())
            .catch((err) => err)

        return res;
    } catch (error) {
        console.log(error);
        
    }
}

const userService = {
    profile,
    updateProfile,
    getUserDetails
}

export default userService;