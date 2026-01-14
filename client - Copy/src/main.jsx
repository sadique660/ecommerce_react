import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AppProvider } from './context/ProductContext.jsx'
import { ContextProvider } from './context/CartContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      
      <ContextProvider>
      <App />
      </ContextProvider>
      
    </AppProvider>
  </StrictMode>
)
