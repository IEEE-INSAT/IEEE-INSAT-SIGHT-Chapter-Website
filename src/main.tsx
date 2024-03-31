import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { Router } from './router.tsx'
import { Providers } from './providers/index.tsx'


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Providers>
      <Router/>
    </Providers>
  </React.StrictMode>,
)
