import React from 'react'
import Footer from '../component/Footer'
import { FaArrowRight } from "react-icons/fa6";

export default function Cvpage() {
return (
    <div>

        <header className="flex justify-between items-center  bg-background/40 z-50 fixed  top-0 left-0 w-full border border-white/10 backdrop-blur-md">
            <img src="/logo.png" className="w-50"/>
            <a href="/">
            <h1 className="text-propeleOpacity flex items-center gap-2 text-3xl mr-10">
                Back
                <FaArrowRight />
            </h1>
            </a>
        </header>
        
        <main>
            <div className="flex justify-center mt-25">
                <img src="/my-cv.jpg" className="mx-10 w-80 sm:w-100 md:w-150" />
            </div>
        </main>1
        <Footer/>
    
    </div>
)
}

