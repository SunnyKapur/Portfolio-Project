import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import { postContact } from '../api/contact.api'
import type { ContactFormValues, ContactStatus } from '../lib/contact.types'

interface ContactRejection {
  message: string
  fieldErrors: Record<string, string[]> | null
}

interface ContactState {
  status: ContactStatus
  message: string | null
  fieldErrors: Record<string, string[]> | null
}

const initialState: ContactState = {
  status: 'idle',
  message: null,
  fieldErrors: null,
}

export const submitContact = createAsyncThunk<string, ContactFormValues, { rejectValue: ContactRejection }>(
  'contact/submit',
  async (values, { rejectWithValue }) => {
    try {
      return await postContact(values)
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        const data = err.response.data as { message?: string; errors?: Record<string, string[]> }
        return rejectWithValue({
          message: data.message ?? 'Something went wrong. Please try again.',
          fieldErrors: data.errors ?? null,
        })
      }
      return rejectWithValue({ message: 'Network error. Please try again.', fieldErrors: null })
    }
  },
)

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    resetContactForm: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContact.pending, (state) => {
        state.status = 'loading'
        state.message = null
        state.fieldErrors = null
      })
      .addCase(submitContact.fulfilled, (state, action) => {
        state.status = 'success'
        state.message = action.payload
        state.fieldErrors = null
      })
      .addCase(submitContact.rejected, (state, action) => {
        state.status = 'error'
        state.message = action.payload?.message ?? 'Something went wrong. Please try again.'
        state.fieldErrors = action.payload?.fieldErrors ?? null
      })
  },
})

export const { resetContactForm } = contactSlice.actions
export default contactSlice.reducer
