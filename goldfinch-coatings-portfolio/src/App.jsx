import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { Navbar } from './components/Navbar'
import { Home } from './pages/Home'
import { Footer } from './components/Footer'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Application } from './pages/Application'
import { Products } from './pages/Products'
import SplashCursor from './components/UI/SplashCursor'



export function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/applications" element={<Application />} />
          <Route path="/products" element={<Products />} />

          {/* Optional: 404 Page or Redirect to Home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
<SplashCursor />
      <Footer />
    </>

  )
}