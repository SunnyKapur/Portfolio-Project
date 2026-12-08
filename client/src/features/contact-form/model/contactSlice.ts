import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { postContact } from '../api/contact.api'
import type { ContactFormValues, ContactStatus } from '../lib/contact.types'

interface ContactRejection {
  message: string
  fieldErrors: Record<string, string[]> | null
}

interface ContactState {
  requestId: string | null
  status: ContactStatus
  message: string | null
  fieldErrors: Record<string, string[]> | null
}

const initialState: ContactState = {
  requestId: null,
  status: 'idle',
  message: null,
  fieldErrors: null,
}

export const submitContact = createAsyncThunk<string, ContactFormValues, { rejectValue: ContactRejection }>(
  'contact/submit',
  async (values, { rejectWithValue }) => {
    try {
      const { ok, data } = await postContact(values)
      if (ok && typeof data?.message === 'string') return data.message

      return rejectWithValue({
        message: typeof data?.message === 'string' ? data.message : 'Something went wrong. Please try again.',
        fieldErrors: data?.errors ?? null,
      })
    } catch {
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
      .addCase(submitContact.pending, (state, action) => {
        state.requestId = action.meta.requestId
        state.status = 'loading'
        state.message = null
        state.fieldErrors = null
      })
      .addCase(submitContact.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.requestId = null
        state.status = 'success'
        state.message = action.payload
        state.fieldErrors = null
      })
      .addCase(submitContact.rejected, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.requestId = null
        state.status = 'error'
        state.message = action.payload?.message ?? 'Something went wrong. Please try again.'
        state.fieldErrors = action.payload?.fieldErrors ?? null
      })
  },
})

export const { resetContactForm } = contactSlice.actions
export default contactSlice.reducer
