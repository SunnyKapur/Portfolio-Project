import { Schema, model } from 'mongoose'

export interface ContactMessageDoc {
  name: string
  email: string
  message: string
  createdAt: Date
}

const contactMessageSchema = new Schema<ContactMessageDoc>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now },
})

export const ContactMessage = model<ContactMessageDoc>('ContactMessage', contactMessageSchema)
