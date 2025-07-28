import { configureStore } from '@reduxjs/toolkit';
import { authApi } from './auth/authApi';
import { createClassApi } from './class/classApi';
import { createSubjectApi } from './subject/subjectApi';

export const store = configureStore({
  reducer: {
      [authApi.reducerPath] : authApi.reducer,
      [createClassApi.reducerPath]:createClassApi.reducer,
      [createSubjectApi.reducerPath]: createSubjectApi.reducer,
    
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware().concat(authApi.middleware).concat(createClassApi.middleware).concat(createSubjectApi.middleware)
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
