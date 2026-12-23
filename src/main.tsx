import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './styles/globaStyles/color-palette.css'
import './styles/globaStyles/typography.css'
import './styles/globaStyles/spacing.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
