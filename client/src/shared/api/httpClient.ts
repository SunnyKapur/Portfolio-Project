import axios from 'axios'

// Relative base URL on purpose: Vite's dev proxy and Vercel's rewrites
// both forward "/api/*" to the real backend, so the client code never
// needs to know the backend's actual host.
export const httpClient = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})
