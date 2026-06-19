import React, { useState } from 'react';
import Auras from './Auras';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import ProtectedRouter from './ProtectedRoute';


export default function PasswordSystem({setuser}) {
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const correctPassword = "d"

  const handleLogin = () => {
    if (password === correctPassword) {
      setuser(true)
      navigate('/auras')
    } else {
      alert("ნუ მაიმუნობ თუ პაროლი არ იცი !!!!!");
    }
  }

  return (
    <div className="flex justify-center items-center  bg-[url(/assets/bgg.png)] bg-cover h-[100vh] w-[100vw]  max-sm:bg-gray-900 ">
      <div className="border-5 border-cyan-400/20 bg-white/10 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.3),0_0_60px_rgba(0,150,255,0.15)] max-sm:w-[400px] w-[600px]  flex justify-center items-center  text-white  p-[20px] rounded-[20px] flex flex-col items-center gap-[20px] ">
        <div className='flex gap-[100px] items-start w-full justify-start max-sm:flex-col max-sm:items-center'>
          <Link to='/' className='text-[25px] flex items-center   justify-start text-gray-500 max-sm:w-full '><h1 className='text-[30px] text-[#12d0e5]'>←</h1> go back</Link>
          <img src="./assets/lock.png" className='w-[100px] max-sm:hidden ' alt="" />
        </div>

        <h1 className='text-[70px] '><b>Log in</b></h1>

        <div className='w-[100px] h-[5px] rounded-full  bg-linear-to-r from-blue-900 mb-[20px] to-cyan-500 '>

        </div>

        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="🔒 Enter Password..." className="p-[5px] w-full h-[80px] rounded-[10px] max-sm:text-[20px] text-[30px] pt-[0px] pb-[0px] border-[1px]  focus:border-[0px] " />
        <button onClick={handleLogin} className="w-full max-sm:text-[20px] text-[40px] bg-linear-to-r from-blue-900 to-cyan-500  max-sm:pl-[25px] h-[80px] pl-[50px] hover:border-[3px] max-sm:pr-[25px] pr-[50px] flex items-center rounded-[7px] flex justify-center text-center cursor-pointer hover:text-black hover:bg-white hover:border-indigo-500/100 duration-300  ">Log in</button>

      </div>
    </div>
  );
}