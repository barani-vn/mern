import { useState } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Tasks from './pages/Tasks'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'
import Navbar from './components/Navbar'
import ErrorBoundary from './components/Error'
import './App.css'

function App() {

  return (
    <div>
    <BrowserRouter>
    <Navbar/>
    <ErrorBoundary>
      <Routes>
        <Route path="/tasks" element={<Tasks/>}/>
        <Route path="/analytics" element={<Analytics/>}/>
        <Route path="/settings" element={<Settings/>}/>
      </Routes>
    </ErrorBoundary>
    </BrowserRouter>
    </div>
  )
}

export default App
