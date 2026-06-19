import React from 'react'
import { Link } from 'react-router-dom'

export default function ContactUs() {
  return (
    <div className='bg-[url(/assets/BGIA.png)] w-full h-[100vh] bg-cover flex  flex-col max-sm:h-[160vh] max-sm:items-center w-full gap-[70px] max-sm:gap-[30px] items-center'>
      <header className='w-full max-w-[1000px] max-sm:w-[400px] text-white bg-[#2d3035] rounded-b-[25px] p-[10px] flex items-center justify-between shadow-[0_20px_40px_rgba(0,0,0,0.8)_rgba(255,255,255,0.05)]'>
        <h1 className='flex text-[30px] items-center '><img src="./assets/chad.png" alt="chad" className='w-[40px] h-[40px]' /><b>GOA</b></h1>
        <ul className='flex gap-[30px] text-[30px] max-sm:hidden'>
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/'>main</Link></li>
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/courses'>Courses</Link></li>
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/mentors'>Mentors</Link></li>
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/login'>Auras</Link></li>
        </ul>
        <Link to='/bar' className='text-[30px] lg:hidden sm:hidden'>☰</Link>
      </header>

      <div className='flex justify-around max-sm:justify-center max-sm:justify-center max-sm:flex-col max-sm:gap-[30px] lg:w-full'>
        <div className='bg-black/30 flex h-[200px] w-[250px] flex-col items-center gap-[15px] p-[20px] flex  rounded-[10px] text-white'>
          <img src="./assets/fb.png" className='w-[150px]' alt="" />
          <a className='text-[30px]' href="https://www.facebook.com/nika11keshelava"><b>Facebook</b></a>
        </div>
        <div className='bg-black/20 flex h-[200px] w-[250px] flex-col items-center gap-[15px] p-[20px] rounded-[10px] text-white'>
          <img className='h-[100px]' src="./assets/insta.png" alt="" />
          <a className='text-[30px]' href="https://www.instagram.com/goal_oriented_academy__goa/"><b>instagram</b></a>
        </div>
      </div>
      <img className='max-sm:hidden w-[500px]' src="./assets/contact.png" alt="" />
      <div className='flex justify-around max-sm:flex-col max-sm:gap-[30px] lg:w-full'>
        <div className='bg-black/20 flex h-[200px] w-[250px] flex-col items-center gap-[15px] p-[20px] flex  rounded-[10px] text-white'>
          <img className='h-[100px]' src="./assets/tik.png" alt="" />
          <a className='text-[30px]' href="https://www.tiktok.com/@goal_oriented_academy?lang=en"><b>Tiktok</b></a>
        </div>
        <div className='bg-black/20 flex h-[200px] w-[250px]  flex-col items-center gap-[15px] p-[20px] rounded-[10px] text-white'>
          <img className='h-[70px]' src="./assets/MMA.png" alt="" />
          <a className='text-[30px] text-center' href="https://www.facebook.com/nika1keshelava/ "><b>GOA MMA <br /> Facebook</b></a>
        </div>
      </div>
    </div>
  )
}