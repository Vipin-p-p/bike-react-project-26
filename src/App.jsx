
import { Route, Routes } from 'react-router-dom'
import './App.css'

import Home from './Pages/Home'
import Bikes from './Pages/Bikes'
import Info from './Pages/Info'
import Saved from './Pages/Saved'
import View from './Pages/View'
import Booking from './Pages/Booking'
import Pnf from './Pages/Pnf'

import Header from './Components/Header'
import Footer from './Components/Footer'
import { ToastContainer } from 'react-toastify'

function App() {
  return (
    <>
      <Header/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/bikes" element={<Bikes/>}/>
        <Route path="/add-bike" element={<Info/>}/>
        <Route path="/all-bookings" element={<Saved/>}/>
        <Route path="/bike/:id" element={<View/>}/>
        <Route path="/booking/:id" element={<Booking/>}/>
        <Route path="/*" element={<Pnf/>}/>
      </Routes>

      <Footer/>

      <ToastContainer position="top-center" theme="light" autoClose={3000}/>
    </>
  )
}

export default App