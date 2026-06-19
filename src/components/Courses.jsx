import React from 'react'
import { Link } from 'react-router-dom'

export default function Courses() {
  return (
    <div className='bg-[url(./assets/BGIA.png)] flex justify-center items-center flex-col max-sm:h-[250vh] gap-[0px] p-[20px] h-[100vh] bg-cover'>
      <header className='w-full max-w-[1000px] max-sm:w-[400px]  rounded-[20px] text-white bg-linear-to-r from-white/5 mb-[20px] via-blue-500/5 to-white/5 backdrop-blur-xl rounded-[25px] p-[10px] flex items-center justify-between shadow-[0_20px_40px_rgba(0,0,0,0.8)_rgba(255,255,255,0.05)]'>
        <h1 className='flex text-[30px] items-center '><img src="./assets/chad.png" alt="chad" className='w-[40px] h-[40px] max-sm:hidden' /><b>GOA</b></h1>
        <ul className='flex gap-[30px] text-[30px] max-sm:hidden'>
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/'>main</Link></li>
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/contactus'>Contact Us</Link></li>              
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/mentors'>Mentors</Link></li>
          <li className='hover:underline hover:underline-offset-8 hover:decoration-2 hover:decoration-green-500 duration-300 cursor-pointer'><Link to='/login'>Auras</Link></li>
        </ul>
        <Link to='/bar' className='text-[30px] lg:hidden sm:hidden'>☰</Link>
      </header>
    
      <main className=' flex justify-center items-center items-center h-full'>
        <div className='flex flex-col gap-[15px] max-sm:justify-around h-full'>
          <div className='w-[1400px] flex gap-[40px] max-sm:flex-col max-sm:w-[400px] max-sm:h-[700px] rounded-[10px] bg-gray-900 text-white h-[250px]'>
            <img src="./assets/programmist.jpeg" className='h-full max-sm:w-full w-[25%] max-sm:rounded-bl-[0px] max-sm:rounded-t-[10px] rounded-l-[10px]' alt="" />
            <div className='text-white p-[30px] flex flex-col gap-[15px]'>
              <h1 className='text-[25px]'>პროგრამირება</h1>
              <p className='text-gray-300'>გოა-ში პროგრამირება ერთ-ერთი ყველაზე გავრფცელებული კურსია იე მოიცავს front და back end - ს web dewelopment სა და სხვა მრავალ პროგრამირების ენას და ამ კურსის წარმატებით დამთავრებაში მიიღებთ სერთიპიკატს ასევე პროგრამიერბაში არიან ერთ ერთი ყველაზე გამოცდილი მენტორები მთელი საქართველოს მასშტაბით</p>
              
              <label className='text-[15px]' htmlFor="prises"><b>ფასები</b></label>
              <ul className='flex gap-[20px] text-[15px] text-gray-300' id='prises '>
                <li>speed 1 : 170₾</li>
                <li>speed 2 : 290₾</li>
                <li>speed 3 : 390₾</li>
                <li>speed 4 : 490₾</li>
              </ul>
            </div>
          </div>



          <div className='w-[1400px] flex gap-[40px] max-sm:flex-col max-sm:h-[700px]  max-sm:w-[400px] rounded-[10px] bg-gray-900 text-white h-[250px]'>   
            <div className='text-white p-[30px] flex flex-col gap-[15px]'>
              <h1 className='text-[25px]'>კიბერ უსაფრთხოება</h1>
              <p className='text-gray-300'>გოა-ში კიბერ უსაფრთხოება ერთ-ერთი ყველაზე გავრფცელებული კურსია იე მოიცავს დაჰაკვისაგან თავდაცვის  სრულიად შესწავლასა და სხვა მრავალ პროგრამირების ენას  ამ კურსის წარმატებით დამთავრებაში მიიღებთ სერთიპიკატს ასევე კიბერ უსაფრთხოებაზე არიან ერთ ერთი ყველაზე გამოცდილი მენტორები მთელი საქართველოს მასშტაბით</p>
              
              <label className='text-[15px]' htmlFor="prises"><b>ფასები</b></label>
              <ul className='flex gap-[20px] text-gray-300' id='prises '>
                <li>speed 2 : 290₾</li>
              </ul>
            </div>
            <img src="./assets/hacker.jpeg" className='h-full max-sm:w-full w-[25%] max-sm:rounded-tr-[0px] max-sm:rounded-b-[10px] rounded-r-[10px]' alt="" />
          </div>


          <div className='w-[1400px] flex gap-[40px] max-sm:flex-col max-sm:h-[700px]  max-sm:w-[400px] rounded-[10px] bg-gray-900 text-white h-[250px]'>
            <img src="./assets/desginer.jpeg" className='h-full max-sm:w-full w-[30%] max-sm:rounded-bl-[0px] max-sm:rounded-t-[10px] rounded-l-[10px]' alt="" />
            <div className='text-white p-[30px] flex flex-col gap-[20px]'>
              <h1 className='text-[25px]'>გრაფიკული დიზაინი</h1>
              <p className='text-gray-300 '>web developer ების კონკურენტები უკომენტაროდ.</p>
              
              <label className='text-[15px]' htmlFor="prises"><b>ფასები</b></label>
              <ul className='flex gap-[20px] text-gray-300' id='prises '>
                <li>speed 1 : 170₾</li>
                <li>speed 2 : 290₾</li>
                <li>speed 3 : 390₾</li>
                <li>speed 4 : 490₾</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
