import React from 'react'
import { Link } from 'react-router-dom'

export default function Bar() {
  return (
    <div className='max-sm:h-[100vh]'>
    <div className='bg-[url(/assets/bg.png)] max-sm:hidden gap-[100px]  flex justify-center items-center text-white h-[100vh]'>
        <div className='flex flex-col gap-[10px] items-center'>
            <h1 className='text-[100px] max-sm:text-[70px]'><b>404-error</b></h1>
            <h1 className='text-[70px] max-sm:text-[40px]'><b>PAGE NOT FOUND</b></h1>
            <div className='p-[3px] rounded-[200px] bg-linear-to-r from-cyan-500 to-blue-500'>
                <Link className='text-[40px] max-sm:text-[30px] rounded-[200px] bg-black border-linear-to-r from-cyan-500 to-blue-500 p-[20px] pt-[5px] pb-[5px] ' to='/'>go back</Link>
            </div>
        </div>
        <img className='w-[500px]' src="./assets/Group.svg" alt="" />
    </div>
    <div className='bg-[#2d3035] text-white h-[100vh] flex justify-center items-center flex-col text-[40px]'>
        <Link to='/'>home</Link>
        <Link to='/login'>auras</Link>
        <Link to='/courses'>courses</Link>
        <Link to='/contactus'>contact us</Link>
        <Link to='/mentors'>Mentors</Link>
    </div>
    </div>
  )
}
