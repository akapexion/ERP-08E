import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DashboardLayout from './dashboard/DashboardLayout'
import AppLayout from './AppLayout'
import AddEmployee from './dashboard/admin/AddEmployee'

const App = () => {
  return (
    <>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Route>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route path="addemployee" element={<AddEmployee />} />
          </Route>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App