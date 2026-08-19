import { configureStore } from '@reduxjs/toolkit'
import themeReducer from '@/features/theme-toggle/model/themeSlice'
import contactReducer from '@/features/contact-form/model/contactSlice'

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    contact: contactReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
