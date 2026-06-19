import React from 'react'
import ContactUs from './ContactUs'
import Login from './Login'
import { Link } from 'react-router-dom'

export default function Auras() {
  return (
    <div className='max-sm:bg-gray-900 h-screen bg-[url(/assets/bgauras.jpeg)] bg-cover text-white h-schreen flex flex-col gap-[30px]'>
      <video muted autoPlay loop className='fixed z-[-1] w-[100vw] ' >
        <source src='/assets/BG.mp4' />
      </video>
      <header>
        <div className='flex flex-col items-center fixed text-green-600'>
          <h1 className='text'><b>GOA • Goal Oriented Academy</b></h1>
          <hr className='w-[99vw]' />
        </div>
        <div className='pt-7'></div>
        <div className='  bg-gray-950 w-full flex rounded-b-[10px] justify-around max-sm:items-center '>

          <h1 className='flex font-sans '>welcome to GOA <img className='h-[30px]' src="./assets/chad.png" alt="" /></h1>
          <ul className='flex gap-[10px] max-sm:hidden'>
            <li className='hover:underline hover:text-green-600 duration-700 ease-in-out '><Link to='/'>main</Link></li>
            <li className='hover:underline hover:text-green-600 duration-700 ease-in-out '><Link to='/contactus'>contact us</Link></li>
            <li className='hover:underline hover:text-green-600 duration-700 ease-in-out '> <Link to='/courses'>courses</Link></li>
            <li className='hover:underline hover:text-green-600 duration-700 ease-in-out '> <Link to='/mentors'>Mentors</Link></li>
          </ul>
          <Link to='/bar' className='text-[20px] lg:hidden sm:hidden'>☰</Link>
        </div>
      </header>
      <main className=' flex justify-center items-center h-full max-sm:items-start '>

        <div className='grid grid-cols-6 bg-black/10 p-[10px] bg-gray-950 rounded-[10px]  max-sm:text-[8px]'>

          
          <div className='flex flex-col items-center gap-[10px]'>
            <div>
              <h1>სახელი</h1>
            </div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            <div><input placeholder='სახელი' type="text" /></div>
            
          </div>


          <div className='flex flex-col items-center gap-[10px]'>
            <div>
              <h1>აურა</h1>
            </div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
          </div>


          <div  className='flex items-center flex-col gap-[10px]'>
            <div>
              <h1>საკლასო</h1>
            </div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
          </div>


          <div className='flex flex-col items-center gap-[10px]'>
            <div>
              <h1>პასუხები</h1>
            </div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
          </div>


          <div className='flex flex-col items-center gap-[10px]'>
            <div>
              <h1>კამერა</h1>
            </div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
          </div>


          <div className='flex flex-col items-center gap-[10px]'>
            <div>
              <h1>დახმარება</h1>
            </div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
            <div><input placeholder='0' className='w-[40px]' type="number" /></div>
          </div>  

        </div>

      </main >
    </div >
  )
}
