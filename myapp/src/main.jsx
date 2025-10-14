import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Mainlayout from './layout/Mainlayout'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  
   <Mainlayout/>
  </StrictMode>,
)
