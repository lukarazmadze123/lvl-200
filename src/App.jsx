import React, { useState } from 'react'
import { Link, Outlet, Route, Routes } from 'react-router-dom'
import Main from './components/Mainn'
import ContactUs from './components/ContactUs'
import Login from './components/Login'
import Auras from './components/Auras'
import ProtectedRouter from './components/ProtectedRoute'
import Bar from './components/Bar'
import NotFound from './components/NotFound'
import Courses from './components/Courses'
import Mentors from './components/Mentors'
export default function App() {
  const [user,setuser] = useState(false)
  return (
    <div>
      <Routes>
        <Route index element={<Main />}></Route>
        <Route path='/contactus' element={<ContactUs />}></Route>
        <Route element={<ProtectedRouter user={user} />}>
          <Route path='auras' element={<Auras />}></Route>
        </Route>
        <Route path='/login' element={<Login  setuser={setuser} />}></Route>
        <Route path='/bar' element={<Bar></Bar>}></Route>
        <Route path='/courses' element={<Courses></Courses>}></Route>
        <Route path='/mentors' element={<Mentors></Mentors>}></Route>
        <Route path='*' element={<NotFound /> } />
      </Routes>
    </div>
  )
}
