import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className='max-sm:bg-black max-sm:flex-col bg-[url(/assets/bg.png)] gap-[100px] flex justify-center items-center text-white h-[100vh]'>
        <div className='flex flex-col gap-[10px] items-center'>
            <h1 className='text-[100px] max-sm:text-[70px]'><b>404-error</b></h1>
            <h1 className='text-[70px] max-sm:text-[40px]'><b>PAGE NOT FOUND</b></h1>
            <div className='p-[3px] rounded-[200px] bg-linear-to-r from-cyan-500 to-blue-500'>
                <Link className='text-[40px] max-sm:text-[30px] rounded-[200px] bg-black border-linear-to-r from-cyan-500 to-blue-500 p-[20px] pt-[5px] pb-[5px] ' to='/'>go back</Link>
            </div>
        </div>
        <img className='w-[500px]' src="./assets/Group.svg" alt="" />
    </div>
  )
}
