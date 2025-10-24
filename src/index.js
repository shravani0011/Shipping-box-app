import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { BoxProvider } from './context/BoxContext'
import './style.css'

const root = createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <BoxProvider>
        <App />
      </BoxProvider>
    </BrowserRouter>
  </React.StrictMode>
)
