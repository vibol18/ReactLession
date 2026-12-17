import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import OnClick from './event/OnClick.jsx';
import HandleClick from './event/HandleClick.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <OnClick/>
    <HandleClick/>
  </StrictMode>,
)
