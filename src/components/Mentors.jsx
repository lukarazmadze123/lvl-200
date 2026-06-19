import React from 'react'
import { Link } from 'react-router-dom'

export default function Mentors() {
  return (
    <div className='bg-[url(./assets/bgg.png)] bg-cover flex flex-col gap-[20px] h-[100vh]  max-sm:h-[450vh]'>
        <header className=' w-full border-b-5 border-cyan-400/20 shadow-[0_10px_30px_rgba(0,0,0,0.3),0_0_60px_rgba(0,150,255,0.15)]  text-white bg-[#191a2d] p-[15px] flex items-center justify-around shadow-[0_20px_40px_rgba(0,0,0,0.8),_inset_0_1px_1px_rgba(255,255,255,0.05)]'>
            <h1 className='flex text-[30px] items-center '><img src="./assets/chad.png" alt="chad" className='w-[40px] h-[40px] max-sm:hidden' /><b>GOA</b></h1>
            <ul className='flex gap-[30px] text-[30px] max-sm:hidden'>
            <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/contactus'>Contact Us</Link></li>
            <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/courses'>Courses</Link></li>
            <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/'>Main</Link></li>
            <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/login'>Auras</Link></li>
            </ul>
            <div className='flex items-center gap-[10px] max-sm:hidden'>
                <a className='text-[30px]' href="https://www.facebook.com/nika11keshelava">
                    <img src="./assets/fb.png" className='w-[50px]' alt="" />
                </a>
                <a className='text-[30px]' href="https://www.instagram.com/goal_oriented_academy__goa/">
                    <img className='h-[30px]' src="./assets/insta.png" alt="" />
                </a>
                <a className='text-[30px]' href="https://www.tiktok.com/@goal_oriented_academy?lang=en">
                    <img className='h-[35px]' src="./assets/tik.png" alt="" />
                </a>
            </div>
            <Link to='/bar' className='text-[30px] lg:hidden sm:hidden'>☰</Link>
      </header>



    
        <main className='flex flex-col items-center w-full text-white gap-[20px]'>
            <h1 className='text-[40px] text-[#aadde6]'><b>Mentors</b></h1>
            <div className=' grid grid-cols-4 gap-[50px]  max-sm:grid-cols-1' >
                <div className="border-5 border-cyan-400/20 bg-white/10 p-[10px] flex flex-col items-center backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.3),0_0_60px_rgba(0,150,255,0.15)] text-white w-[300px] h-[330px] rounded-[10px] ">
                    <img src="./assets/mentors/top.jpg" className='rounded-[20px] w-[80px] border-5 border-[#9ddee7]/20' alt="" />
                    <h1 className='text-[20px]'> <b>david grdzelishvili</b></h1>
                    <h2 className='text-[#a8dbdf] text-[19px]'>web deweloper</h2>
                    <p className='p-[10px] text-center text-gray-400'>Goa's best mentor and professional in his field, once you contact him, you will never be left out among the best of the best 💯</p>
                </div>

                <div className="border-5 border-cyan-400/20 bg-white/10 p-[10px] flex flex-col items-center backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.3),0_0_60px_rgba(0,150,255,0.15)] text-white w-[300px] h-[330px] rounded-[10px] ">
                    <img src="./assets/mentors/vano.jpg" className='rounded-[20px] w-[80px] border-5 border-[#9ddee7]/20' alt="" />
                    <h1 className='text-[20px] text-center'> <b>vano motiashvili </b></h1>
                    <h2 className='text-[#a8dbdf] text-[19px] text-center'>web deweloper <br /> & algorithms </h2>
                    <p className='p-[10px] text-gray-400 text-center'>One of the most serious mentors who knows a lot and has a lot of experience.</p>
                </div>
            
                <div className="border-5 border-cyan-400/20 bg-white/10 p-[10px]  flex flex-col items-center backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.3),0_0_60px_rgba(0,150,255,0.15)] text-white w-[300px] h-[330px] rounded-[10px] ">
                    <img src="./assets/mentors/bako.jpg" className='rounded-[20px] w-[80px] border-5 border-[#9ddee7]/20' alt="" />
                    <h1 className='text-[20px]'> <b>bako shengelia </b></h1>
                    <h2 className='text-[#a8dbdf] text-[19px]'>Graphic designer</h2>
                    <p className='p-[10px] text-gray-400 text-center'>A graphic designer who is a professional in his field, has very good communication skills and is quite strict.</p>
                </div>

                <div className="border-5 border-cyan-400/20 bg-white/10 p-[10px] flex flex-col items-center backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.3),0_0_60px_rgba(0,150,255,0.15)] text-white w-[300px] h-[330px] rounded-[10px] ">
                    <img src="./assets/mentors/lika.jpg" className='rounded-[20px] w-[80px] border-5 border-[#9ddee7]/20' alt="" />
                    <h1 className='text-[20px]'> <b>lika chikvadze</b></h1>
                    <h2 className='text-[#a8dbdf] text-[19px]'>web deweloper</h2>
                    <p className='p-[10px] text-gray-400 text-center'>First girl mentor in Goa 💯</p>
                </div>

                <div className="border-5 border-cyan-400/20 bg-white/10 p-[10px] flex flex-col items-center backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.3),0_0_60px_rgba(0,150,255,0.15)] text-white w-[300px] h-[330px] rounded-[10px] ">
                    <img src="./assets/mentors/kobaxa.jpg" className='rounded-[20px] w-[80px] h-[80px] border-5 border-[#9ddee7]/20' alt="" />
                    <h1 className='text-[20px]'> <b>andria kobaxidze</b></h1>
                    <h2 className='text-[#a8dbdf] text-[19px]'>web deweloper</h2>
                    <p className='p-[10px] text-gray-400 text-center'>Goa's mentor and professional in his field, once you contact him, you will never be left out among the best of the best 💯</p>
                </div>

                <div className="border-5 border-cyan-400/20 bg-white/10 p-[10px] flex flex-col items-center backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.3),0_0_60px_rgba(0,150,255,0.15)] text-white w-[300px] h-[330px] rounded-[10px] ">
                    <img src="./assets/nika.jpeg" className='rounded-[20px] w-[80px] border-5 border-[#9ddee7]/20' alt="" />
                    <h1 className='text-[20px]'> <b>Nika keshelava</b></h1>
                    <h2 className='text-[#a8dbdf] text-[19px]'>web deweloper</h2>
                    <p className='p-[10px] text-gray-400 text-center'>GOA creator and CEO</p>
                </div>
        
                <div className="border-5 border-cyan-400/20 bg-white/10 p-[10px] flex flex-col items-center backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.3),0_0_60px_rgba(0,150,255,0.15)] text-white w-[300px] h-[330px] rounded-[10px] ">
                    <img src="./assets/mentors/zurab.png" className='rounded-[20px] w-[80px] h-[80px] border-5 border-[#9ddee7]/20' alt="" />
                    <h1 className='text-[20px]'> <b>zurab kutchava</b></h1>
                    <h2 className='text-[#a8dbdf] text-[19px]'>web deweloper & SQL</h2>
                    <p className='p-[10px] text-gray-400 text-center'>nika keshelava's teacher</p>
                </div>
        
                <div className="border-5 border-cyan-400/20 bg-white/10 p-[10px] flex flex-col items-center backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.3),0_0_60px_rgba(0,150,255,0.15)] text-white w-[300px] h-[330px] rounded-[10px] ">
                    <img src="./assets/mentors/molodini.jpg" className='rounded-[20px] w-[80px] border-5 border-[#9ddee7]/20' alt="" />
                    <h1 className='text-[20px]'> <b>gabriel molodini</b></h1>
                    <h2 className='text-[#a8dbdf] text-[19px]'>web deweloper</h2>
                    <p className='p-[10px] text-gray-400 text-center text-center'>ferst in goa <br /> ferst leader <br /> ferst leader <br /> ferst assistent <br /> first mentor</p>
                </div>
            </div>


        </main>
    </div>
  )
}
