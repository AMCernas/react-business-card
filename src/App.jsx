import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Info from './assets/components/Info.jsx'
import About from './assets/components/About.jsx'
import Interests from './assets/components/Interests.jsx'
import Footer from './assets/components/Footer.jsx'

function App() {
  return (
    <>
      <Info/>
      <About/>
      <Interests/>
      <Footer/>
    </>
  )
}

export default App
