import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//  import './index.css'
// import Login from './App.tsx'
import BookApp from './Livre.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BookApp/>
  </StrictMode>,
)
