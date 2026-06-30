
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
                <img src="/tailwind.css.jpg" className=" block mx-auto mt-25 rounded-full w-30 md:w-50" />

                <h1 className="flex justify-center text-center text-white text-2xl md:text-3xl mt-5 ">
                Mastering CSS in Tailwind CSS
                </h1>
                <p className=" w-11/12 mx-auto flex justify-center text-center text-textParagraph mt-2">
                    Coordinate the interfaces of your website, easily and super fast, using the TailWind CSS utility
                </p>
                <div className="flex justify-center gap-3 mt-5">
                    <p className="bg-backgroundCard text-textParagraph border-borderCard rounded-[10px] px-[10px] py-[4] flex items-center gap-1 ">June 29-2026 <span className="text-white"><SlCalender /></span></p>
                    <p className="bg-backgroundCard text-textParagraph border-borderCard rounded-[10px] px-[10px] py-[4] flex items-center gap-1 ">Tailwind css <span className="text-white"><RiNextjsLine /></span></p>
                    <p className="bg-backgroundCard text-textParagraph border-borderCard rounded-[10px] px-[10px] py-[4] flex items-center gap-1 ">Design <span className="text-white"><FaWpbeginner /></span></p>
                </div>
                <hr className="text-textParagraph opacity-20 w-11/12 mt-5 mx-auto" />
                    <div className="w-11/12 mx-auto">

                <h1 className="text-2xl text-white mt-3">Introduction</h1>
                <p className="text-textParagraph mr-">Tailwind CSS is a Utility-First SS framework that helps you quickly build modern designs with ready-made elements that you can integrate directly into HTML without writing custom CSS.</p>

                <h1 className="text-2xl text-white mt-3">What is Tailwind css</h1>
                <p className="text-textParagraph mr-">Tailwind CSS is an open-source CSS framework that provides low-level utility classes that let you build any design you want without leaving your HTML files.</p>
                
                <h1 className="text-2xl text-white mt-5 mb-1">Key Features</h1>
                <div className="">
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Faster design using ready-made classes.</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>High flexibility and full customization</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Responsive by default</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Small file size in production (Purge CSS)</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Excellent support from a large and well-documented community</p>
                </div>

                <h1 className="text-2xl text-white mt-3">Summary</h1>
                    <p className="text-textParagraph">Tailwind CSS puts you to the test with an amazing 
                        development experience, designing professional interfaces quickly and efficiently. If you're looking for
                         a modern and flexible way to design your websites, Tallwind is the best choice.</p>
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