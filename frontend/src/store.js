import {configureStore} from '@reduxjs/toolkit';

import authReducer from './slices/authSlice';
import useReducer from './slices/userSlice';
import photoReducer from './slices/photoSlice'

export const store = configureStore({
    reducer: {
        auth: authReducer,
        user: useReducer,
        photo: photoReducer
    },
})




/*

Não há **nenhum JSX** aqui! É só JavaScript puro configurando o Redux. Portanto, `.js` é o correto.

## Quando usar cada um:
```
✅ App.jsx          → Tem JSX: <div>, <button>, etc.
✅ index.jsx        → Tem JSX: <Provider>, <App />
✅ store.js         → Só JS puro, sem tags
✅ reducers.js      → Só JS puro
✅ actions.js       → Só JS puro
✅ utils.js         → Só JS puro (funções auxiliares)
*/