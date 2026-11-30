import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
// Import styles directly from the installed @airawat/ar-ui-components package
import '@airawat/ar-ui-components/style.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

