import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App.jsx'
import { SpeedInsights } from "@vercel/speed-insights/react"
import { Analytics } from "@vercel/analytics/react"
import { ScrollToTop } from './components/ScrollToTop.jsx'



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <ScrollToTop/>
    <App/>
    <SpeedInsights />
    <Analytics/>
  </BrowserRouter>
)
