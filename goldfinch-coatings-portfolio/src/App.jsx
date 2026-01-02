import { Router } from 'react-router-dom'
import './App.css'
import { Navbar } from './components/Navbar'
import { Home } from './pages/Home'
import { Footer } from './components/Footer'

export function App() {


  return (
    <>
      
        <Navbar />
        <Home/>
        <Footer/>
      

    </>
  )
}


