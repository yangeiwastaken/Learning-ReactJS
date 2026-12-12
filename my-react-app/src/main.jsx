import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import FirstPage from './FirstPage.jsx'
import SecondPage from './SecondPage.jsx'
import ThirdPage from './ThirdPage.jsx'
import Todo from './Todo.jsx'
import Layout from './components/layout.jsx'
import Weather from './weather.jsx'
import VideoEmbed from './embed.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element = {<Layout />}>
          <Route path="/" element={<FirstPage />} />
          <Route path="/SecondPage" element={<SecondPage />} />
          <Route path="/ThirdPage" element={<ThirdPage />} />
          <Route path="/Todo" element={<Todo />} />
          <Route path="/Weather" element={<Weather />} />
          <Route path="/VideoEmbed" element={<VideoEmbed />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
