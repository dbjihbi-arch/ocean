
import React from 'react'
import { FaArrowRight } from "react-icons/fa6";
import { FaWpbeginner } from "react-icons/fa";
import { RiNextjsLine } from "react-icons/ri";
import { SlCalender } from "react-icons/sl";
import { FaCheck } from "react-icons/fa6";
import { CiTimer } from "react-icons/ci";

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
            <div >
                <img src="/next.js.jpg" className=" block mx-auto mt-25 rounded-full w-30 md:w-50" />

                <h1 className="flex justify-center text-center text-white text-2xl md:text-3xl mt-5 ">
                    Getting Started with 14 Next.js
                </h1>
                <p className=" w-11/12 mx-auto flex justify-center text-center text-textParagraph mt-2">
                    A Beginner's Guide to 14 Next.js We explore its powerful legacy for building fast, SEO-friendly websites.
                </p>
                <div className="flex justify-center gap-3 mt-5">
                    <p className="bg-backgroundCard text-textParagraph border-borderCard rounded-[10px] px-[10px] py-[4] flex items-center gap-1 ">June 29-2026 <span className="text-white"><SlCalender /></span></p>
                    <p className="bg-backgroundCard text-textParagraph border-borderCard rounded-[10px] px-[10px] py-[4] flex items-center gap-1 ">Next.js <span className="text-white"><RiNextjsLine /></span></p>
                    <p className="bg-backgroundCard text-textParagraph border-borderCard rounded-[10px] px-[10px] py-[4] flex items-center gap-1 ">Beginner <span className="text-white"><FaWpbeginner /></span></p>
                </div>
                <hr className="text-textParagraph opacity-20 w-11/12 mt-5 mx-auto" />
                    <div className="w-11/12 mx-auto">

                <h1 className="text-2xl text-white mt-3">Introduction</h1>
                <p className="text-textParagraph mr-">14 Next.js is the latest release of Vercel's Popular framework, offering significant improvements in performance and developer experience. in this article, we'll walk you through the most important features and how to get started.</p>
                
                <h1 className="text-2xl text-white mt-5 mb-1">What's New in 14 Next.js?</h1>
                <div className="">
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Performance Improvements</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Server Components, Better Suppot for</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Improved Developer Experience (DX)</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Turbopack Support (Experimental)</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Routing and Data Improvements</p>
                </div>

                <div className="bg-gradient-to-l from-violet-950 to-orange-950 mt-9 border-backgroundCard rounded-[8px] pl-2">
                    <p className="flex items-center text-amber-700">Note<span className="text-amber-800"><CiTimer /></span></p>
                    <p className="text-textParagraph">Make sure you are using the latest version of Node,js for the best experience.</p>
                </div>
                <h1 className="text-2xl text-white mt-3">Summary</h1>
                    <p className="text-textParagraph">14 Next.js offers an amazing developer experience with significant impr
                        ovements in performance and ease of use. I recommend trying it 
                        in your upcoming projects.</p>
                    </div>
            </div>
                    <div>

        <div className="flex items-center mt-20 max-w-100 sm:max-w-1100 md:max-w-160 lg:max-w-240 mx-auto">
            <div className="w-full h-[3px] bg-gradient-to-l from-propele to-transparent "></div>
            <div>
            <img src="/logo.png" className="w-80 "  />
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
        </main>


    
    </div>
)
}