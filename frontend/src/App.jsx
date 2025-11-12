import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter , Route, Routes } from 'react-router-dom';
import Login from './pages/Login.jsx';
import SignupPage from './pages/SignupPage.jsx';

function App() {
  

  return (
    <BrowserRouter>
    <Routes>  
      <Route path='/login' element={<Login/>}/>
      <Route path='/sign-up' element={<SignupPage/>}/>
    </Routes>
    </BrowserRouter>
        
  )
}

export default App
