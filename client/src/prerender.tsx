import { renderToString } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { RootLayout } from './app/router/RootLayout'
import { HomePage } from './pages/home/HomePage'

export function renderHome() {
  return renderToString(
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<HomePage />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}
