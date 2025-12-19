import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './component/Counting.css'
import Counting from './component/Counting.jsx'

createRoot(document.getElementById('root')).render(
  <Counting/>
)
