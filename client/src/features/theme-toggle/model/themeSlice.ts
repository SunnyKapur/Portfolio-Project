import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { applyTheme, getPreferredTheme } from '../lib/applyTheme'
import type { Theme } from '../lib/theme.types'

interface ThemeState {
  value: Theme
}

const initialTheme = getPreferredTheme()
applyTheme(initialTheme)

const initialState: ThemeState = {
  value: initialTheme,
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.value = state.value === 'dark' ? 'light' : 'dark'
      applyTheme(state.value)
    },
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.value = action.payload
      applyTheme(state.value)
    },
  },
})

export const { toggleTheme, setTheme } = themeSlice.actions
export default themeSlice.reducer
