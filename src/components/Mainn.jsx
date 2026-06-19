import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import ContactUs from './ContactUs'
import Login from './Login'
import ProtectedRouter from './ProtectedRoute'
import Bar from './Bar'
export default function Main() {


  return (

    <div className='bg-[url(/assets/BGIA.png)] max-sm:w-[100vw] max-sm:bg-[#42474d] max-sm:h-[300vh] flex flex-col  gap-[30px] bg-cover h-screen '>
      <header className=' w-full  text-white bg-[#2d3035] p-[10px] flex items-center justify-around shadow-[0_20px_40px_rgba(0,0,0,0.8),_inset_0_1px_1px_rgba(255,255,255,0.05)]'>
        <h1 className='flex text-[30px] items-center '><img src="./assets/chad.png" alt="chad" className='w-[40px] h-[40px] max-sm:hidden' /><b>GOA</b></h1>
        <ul className='flex gap-[30px] text-[30px] max-sm:hidden'>
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/contactus'>Contact Us</Link></li>
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/courses'>Courses</Link></li>
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/mentors'>Mentors</Link></li>
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/login'>Auras</Link></li>
        </ul>
        <Link to='/bar' className='text-[30px] lg:hidden sm:hidden'>☰</Link>
      </header>
      <main className=' flex flex-col items-center max-sm:gap-[70px] gap-[20px]'>



            <div className='flex gap-[70px]  justify-between w-auto max-sm:flex-col '>
              <div className=' border-5 border-[#4ade80]/40 shadow-[0_0_15px_rgba(74,222,128,0.2)] h-[400px] p-[5px] bg-[#20252b] rounded-[25px] w-[400px] p-[20px] flex flex-col items-center gap-[10px]'>
                <img src="./assets/nika.jpeg" className='rounded-full w-[150px] h-[150px] border-5 border-[#4ade80] shadow-[0_0_20px_rgba(74,222,128,0.4)] ' alt="" />
                <h1 className='text-[20px] text-white'><b>Nika Keshelava</b></h1>
                <p className='text-center text-[20px] text-gray-400'>Leading GOA's vision to shape the next generation of tech innovators and problem-solvers.</p>
              </div>
              
              
              <div className='border-5 p-[15px]  border-[#4ade80]/40 shadow-[0_0_15px_rgba(74,222,128,0.2)] h-[400px] p-[5px] bg-[#20252b] rounded-[25px]  w-[400px] p-[20px] flex flex-col items-center justify-center gap-[50px] gap-[10px]'>
                  <div className='flex w-full text-white text-[20px] justify-between'>
                    <div className='text-center'>
                      <img src="./assets/icons/html.png" className='w-[110px]' alt="" />
                      <div>HTML 5</div>
                    </div>
                    <div className='text-center'>
                      <img src="./assets/icons/css.png" className='w-[130px]' alt="" />
                      <div>CSS3</div>
                    </div>
                    <div className='text-center'>
                      <img src="./assets/icons/js.png" className='w-[100px]' alt="" />
                      <div>JS</div>
                    </div>
                  </div>


                  <div className='flex text-white w-full text-[20px] justify-between'>
                    <div className='text-center flex flex-col gap-[10px]'>
                      <img src="./assets/icons/python.png" className='w-[80px]' alt="" />
                      <div>python</div>
                    </div>
                    <div className='text-center'>
                      <img src="./assets/icons/react.png" className='w-[90px]' alt="" />
                      <div>react</div>
                    </div>
                    <div className='text-center'>
                      <img src="./assets/icons/vite.png" className='w-[105px]' alt="" />
                      <div>vite</div>
                    </div>
                  </div>
              </div>
              
              
              
              <div className='p-[1px] bg-[#20252b] border-5  border-[#4ade80]/40 shadow-[0_0_15px_rgba(74,222,128,0.2)] rounded-[25px]'>
              <iframe className='h-[390px] w-[390px] p-[10px] rounded-[25px] invert-[100%] '
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6891.877352621313!2d44.73924666417767!3d41.72668889072939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x404473a591fe4ea3%3A0xe17e6028c2b0458b!2sCoworking%20Delisi%20Hub!5e0!3m2!1sen!2sge!4v1781722806337!5m2!1sen!2sge"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GOA Location"
              ></iframe>
              </div>
            </div>


            <div className='w-[1350px] flex items-center  justify-between p-[30px] rounded-[25px] border-5  border-[#4ade80]/40 shadow-[0_0_15px_rgba(74,222,128,0.2)]  max-sm:flex-col max-sm:h-[750px] max-sm:w-[400px] bg-[#20252b] h-[330px] max-sm:gap-[40px]'>
              <div className='text-white'>
                <h1 className='text-[45px]'>GOA is not just an academy...</h1>
                <p className='text-gray-300 text-[20px] text-base '>We are a quantum leap in technical education. Our immersive programs, <br /> expert-led  mentorship, and vibrant ecosystem provide the aura of innovation, <br /> transforming aspiring  developers into industry-ready leaders.</p>
              </div>
              <div className='rounded-full border-5 p-[5px] border-[#4ade80]/40 shadow-[0_0_15px_rgba(74,222,128,0.2)]'>
                <img src="./assets/goa.png" className='h-[250px] rounded-full bg-[#225945] w-[450px]'  alt="" />
              </div>
            </div>
      </main>
    </div>
  )
}