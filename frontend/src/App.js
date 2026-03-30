import React from 'react'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Home from './pages/Home/Home'
import Yoga1 from './pages/Yoga1/Yoga1'
import Yoga2 from './pages/Yoga2/Yoga2'
import Yoga3 from './pages/Yoga3/Yoga3'
import Yoga4 from './pages/Yoga4/Yoga4'
import Yoga5 from './pages/Yoga5/Yoga5'
import Yoga6 from './pages/Yoga6/Yoga6'
import Yoga7 from './pages/Yoga7/Yoga7'
import About from './pages/About/About'
import Tutorials from './pages/Tutorials/Tutorials'
import Admin from './pages/Admin/Admin'

import './App.css'

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path='/home' element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        }/>
        <Route path='/yoga1' element={
          <PrivateRoute>
            <Yoga1 />
          </PrivateRoute>
        } />
        <Route path='/yoga2' element={
          <PrivateRoute>
            <Yoga2 />
          </PrivateRoute>
        } />
        <Route path='/yoga3' element={
          <PrivateRoute>
            <Yoga3 />
          </PrivateRoute>
        } />
        <Route path='/yoga4' element={
          <PrivateRoute>
            <Yoga4 />
          </PrivateRoute>
        } />
        <Route path='/yoga5' element={
          <PrivateRoute>
            <Yoga5 />
          </PrivateRoute>
        } />
        <Route path='/yoga6' element={
          <PrivateRoute>
            <Yoga6 />
          </PrivateRoute>
        } />
        <Route path='/yoga7' element={
          <PrivateRoute>
            <Yoga7 />
          </PrivateRoute>
        } />
        <Route path='/about' element={
          <PrivateRoute>
            <About />
          </PrivateRoute>
        } />
        <Route path='/tutorials' element={
          <PrivateRoute>
            <Tutorials />
          </PrivateRoute>
        } />
        <Route path='/admin' element={
          <PrivateRoute>
            <Admin />
          </PrivateRoute>
        } />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}


