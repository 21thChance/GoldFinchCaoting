import { Router } from 'react-router-dom'
import './App.css'
import { Navbar } from './components/Navbar'
import { Home } from './pages/Home'
import { Footer } from './components/Footer'
import { About } from './pages/About'
import { Contact } from './pages/Contact'

export function App() {


  return (
    <>
      
        <Navbar />
        {/* <Home/> */}
        {/* <About/> */}
        <Contact/>
        <Footer/>
      

    </>
  )
}


