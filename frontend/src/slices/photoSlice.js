import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import photoService from "../services/photoService";

const initialState = {
    photos: [],
    photo: {},
    error: false,
    success: false,
    loading: false,
    message: null
};

// Publish user photo
export const publishPhoto = createAsyncThunk(
    "photo/publish",
    async (photo, thunkAPI) => {
        const token = thunkAPI.getState().auth.user.token

        const data = await photoService.publishPhoto(photo, token)

        // Check for errors
        if (data.errors) {
            return thunkAPI.rejectWithValue(data.errors[0])
        }

        return data;
    }
);

// Get user photos
export const getUserphotos = createAsyncThunk(
    "photo/userphotos",
    async (id, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token

            if (!token) {
                return thunkAPI.rejectWithValue("Usuário não autenticado")
            }

            const data = await photoService.getUserPhotos(id, token)

            // Verificar se retornou um erro
            if (data.errors) {
                return thunkAPI.rejectWithValue(data.errors[0])
            }

            // Garantir que retorna um array
            return Array.isArray(data) ? data : []
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message)
        }
    }
);

// Delete a photo
export const deletePhoto = createAsyncThunk(
    "photo/delete",
    async (id, thunkAPI) => {
        const token = thunkAPI.getState().auth.user.token

        const data = await photoService.deletePhoto(id, token)

        // Check for errors
        if (data.errors) {
            return thunkAPI.rejectWithValue(data.errors[0])
        }

        return data
    }
);

// Update a photo
export const updatePhoto = createAsyncThunk(
    "photo/update",
    async (photoData, thunkAPI) => {
        const token = thunkAPI.getState().auth.user.token


        const data = await photoService.updatePhoto(
            { title: photoData.title },
            photoData.id,
            token
        )

        // Check for errors
        if (data.errors) {
            return thunkAPI.rejectWithValue(data.errors[0])
        }

        return data
    }
);


// Get a photo by id
export const getPhoto = createAsyncThunk(
    "photos/getphoto",
    async (id, thunkAPI) => {

        const token = thunkAPI.getState().auth.user.token
        const data = await photoService.getPhoto(id, token)

        return data

    }

);



// Like a photo
export const like = createAsyncThunk(
    "photos/like",
    async (id, thunkAPI) => {

        const token = thunkAPI.getState().auth.user.token
        const data = await photoService.like(id, token)

        // Check for errors
        if (data.errors) {
            return thunkAPI.rejectWithValue(data.errors[0])
        }
        return data

    }
);

// Add comment to photo
export const comment = createAsyncThunk(
    "photos/comment",
    async (commentData, thunkAPI) => {

        const token = thunkAPI.getState().auth.user.token
        const data = await photoService.comment({ comment: commentData.comment }, commentData.id, token);

        // Check for errors
        if (data.errors) {
            return thunkAPI.rejectWithValue(data.errors[0])
        }
        return data

    }
);

// Get all photos
export const getPhotos = createAsyncThunk(
    "photo/getall",
    async (_, thunkAPI) => {
        const token = thunkAPI.getState().auth.user.token;

        const data = await photoService.getPhotos(token);

        return data

    }
);


// Search photo by title
export const searchPhotos = createAsyncThunk(
    "photo/search",
    async (query, thunkAPI) => {
        const token = thunkAPI.getState().auth.user.token;

        const data = await photoService.searchPhotos(query, token);

        return data
    }

)


export const photoSlice = createSlice({
    name: "photo",
    initialState,
    reducers: {
        resetMessage: (state) => {
            state.message = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(publishPhoto.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(publishPhoto.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;
                state.photo = action.payload;
                state.photos.unshift(state.photo)
                state.message = "Foto publicada com sucesso!"
            })
            .addCase(publishPhoto.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.photo = {};
            })
            .addCase(getUserphotos.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(getUserphotos.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;
                // Garantir que sempre seja um array
                state.photos = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(getUserphotos.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.photos = []; // Manter como array vazio em caso de erro
            })
            .addCase(deletePhoto.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(deletePhoto.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;
                state.photos = state.photos.filter((photo) => {
                    return photo._id !== action.payload.id;
                });
                state.message = action.payload.message;
            })
            .addCase(deletePhoto.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.photo = {};
            })
            .addCase(updatePhoto.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(updatePhoto.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;
                // CORREÇÃO: estava usando state.photo.map (photo é objeto, não array)
                state.photos = state.photos.map((photo) => {
                    if (photo._id === action.payload.photo._id) {
                        return { ...photo, title: action.payload.photo.title };
                    }
                    return photo;
                });
                state.message = action.payload.message;
            })
            .addCase(updatePhoto.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.photo = {};
            })
            .addCase(getPhoto.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(getPhoto.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;
                state.photo = action.payload;
            })
            .addCase(like.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;

                if (state.photo.likes) {
                    state.photo.likes.push(action.payload.userId);
                }
                // CORREÇÃO: estava usando state.photo.map (photo é objeto, não array)
                state.photos = state.photos.map((photo) => {
                    if (photo._id === action.payload.photoId) {
                        photo.likes.push(action.payload.userId);
                        return photo;
                    }
                    return photo;
                });
                console.log("DEPOIS do map:", state.photos);
                state.message = action.payload.message;
            })
            .addCase(like.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(comment.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;

                state.photo.comments.push(action.payload.comment);

                state.message = action.payload.message;
            })
            .addCase(comment.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getPhotos.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(getPhotos.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;
                // Garantir que sempre seja um array
                state.photos = Array.isArray(action.payload) ? action.payload : [];
            })
            .addCase(searchPhotos.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(searchPhotos.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;
                // Garantir que sempre seja um array
                state.photos = action.payload;
            })
    }
});

export const { resetMessage } = photoSlice.actions;
export default photoSlice.reducer