import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Sidebar from './components/Sidebar';

function App() {
 

  return (
    <div className='bg-neutral-200 px-4 h-full ' >
           <HeroSection/>
    </div>
  )
}

export default App
