import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import FirstPage from './FirstPage.jsx'
import SecondPage from './SecondPage.jsx'
import ThirdPage from './ThirdPage.jsx'
import Todo from './Todo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FirstPage />} />
        <Route path="/SecondPage" element={<SecondPage />} />
        <Route path="/ThirdPage" element={<ThirdPage />} />
        <Route path="/Todo" element={<Todo />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
