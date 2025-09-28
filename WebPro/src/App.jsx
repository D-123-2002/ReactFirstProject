import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'

import Home from './Home'
import './Home.css'
import NavBar from './NavBar'

function App() {
  return (

    <div>
      <NavBar/>
      <Home/>
    </div>
  );
}

export default App
