import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { SolicitudVacaciones } from './SolicitudVacaciones'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SolicitudVacaciones/>
  </StrictMode>,
)
