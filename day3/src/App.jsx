import { useState } from 'react'
import Navbar from './components/Navbar'
import Course from './components/Course'
import Hero from './components/Hero'
import Footer from './components/Footer'
import About from './components/About'

import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Course />
      <About />
      <Footer />
    </div>
  )
}

export default App
