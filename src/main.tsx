import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { RouteObject, RouterProvider, createHashRouter } from 'react-router-dom'
import { Page1 } from './pages/page2.tsx'
import { Page2 } from './pages/page1.tsx'




const routes:RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      { path: 'page1', element: <Page1 /> },
      { path: 'page2', element: <Page2 /> },
    ],
  },
]
const router=createHashRouter (routes);
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router}/>
    
  </React.StrictMode>,
)
