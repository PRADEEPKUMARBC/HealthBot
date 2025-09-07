import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import About from './pages/About'
import Chatbot from './pages/Chatbot'
import Knowledge from './pages/Knowledge'
import Contact from './pages/Contact'
import ScrollToTop from './components/ScrollToTop'
import Login from './pages/Login'
import DiseaseDetail from './pages/DiseaseDetail'

const App = () => {
  const location = useLocation(); 

  const hideLayout = location.pathname === "/login"

  return (
    <div className='relative' >
        { !hideLayout && <Navbar />}
      <ScrollToTop />
      <div className='pt-10' >
        <Routes>
        <Route path='/login' element={<Login/>} />
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/chatbot' element={<Chatbot/>} />
        <Route path='/knowledge' element={<Knowledge/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path="/disease/:id" element={<DiseaseDetail />} />
      </Routes>
      {!hideLayout && <Footer/>}
      </div>
    </div>
  )
}

export default App
