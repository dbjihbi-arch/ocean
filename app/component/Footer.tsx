import React from 'react'

function Footer() {
  return (
    <section>
        <div>

        <div className="flex items-center mt-20 max-w-100 sm:max-w-1100 md:max-w-160 lg:max-w-240 mx-auto">
            <div className="w-full h-[3px] bg-gradient-to-l from-propele to-transparent "></div>
            <div>
            <img src="logo.png" className="w-80 "  />
            </div>
            <div className=" w-full h-[3px] bg-gradient-to-r from-propele to-transparent "></div>
        </div>

        </div>
        
        <footer className="border-t-[2px] border-borderCard mt-7">
        <div className=" py-3 max-w-90 md:max-w-175 lg:max-w-240  mx-auto md:flex md:justify-between">
            <p className="text-propeleOpacity text-center md:text-start">©2026 <span className="text-propele">Ibrahim</span>All rights reserved.</p>
            <p className=" hidden md:flex text-propeleOpacity">Built with <span className="text-propele">Next.js, TypeScript & Tailwind Css</span></p>
        </div>
        </footer>
    </section>


  )
}

export default Footer
