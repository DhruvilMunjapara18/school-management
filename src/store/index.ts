import { configureStore } from '@reduxjs/toolkit';
import { authApi } from './auth/authApi';
import { createClassApi } from './class/classApi';
// import { getClassApi } from './class/getClassApi';


export const store = configureStore({
  reducer: {
      [authApi.reducerPath] : authApi.reducer,
      [createClassApi.reducerPath]:createClassApi.reducer,
      // [getClassApi.reducerPath]:getClassApi.reducer,


      
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware().concat(authApi.middleware).concat(createClassApi.middleware)
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
