import React from 'react'

export default function AuthLayout({children}) {
  return (
    <div className='flex'>
        <div className='w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12'>
            <h2 className='text-lg font-medium text-black'>Task Manager</h2>
            {children}
        </div>

        <div className='hidden md:flex w-[40vw] h-screen items-center justify-center bg-[url("/bg-img.png")] bg-cover bg-no-repeat bg-center overflow-hidden'>
        <img className='bgImg' src="bg.jpg" alt="" />
        </div>
    </div>
  )
}
