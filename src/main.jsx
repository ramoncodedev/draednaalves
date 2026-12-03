import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-mono/400.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/sections.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)
