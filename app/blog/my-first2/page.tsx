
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
                <img src="/typeScript.jpg" className=" block mx-auto mt-25 rounded-full w-30 md:w-50" />

                <h1 className="flex justify-center text-center text-white text-2xl md:text-3xl mt-5 ">
                    TypeScript Tips for Writing Better Code Using
                </h1>
                <p className=" w-11/12 mx-auto flex justify-center text-center text-textParagraph mt-2">
                Quality Code and write bug-free applications using these smart TypeScript tips and tricks to increase productivity and write safer, more maintainable code.
                </p>
                <div className="flex justify-center gap-3 mt-5">
                    <p className="bg-backgroundCard text-textParagraph border-borderCard rounded-[10px] px-[10px] py-[4] flex items-center gap-1 ">June 29-2026 <span className="text-white"><SlCalender /></span></p>
                    <p className="bg-backgroundCard text-textParagraph border-borderCard rounded-[10px] px-[10px] py-[4] flex items-center gap-1 "> TypeScript <span className="text-white"><RiNextjsLine /></span></p>
                    <p className="bg-backgroundCard text-textParagraph border-borderCard rounded-[10px] px-[10px] py-[4] flex items-center gap-1 ">Shouting <span className="text-white"><FaWpbeginner /></span></p>
                </div>
                <hr className="text-textParagraph opacity-20 w-11/12 mt-5 mx-auto" />
                    <div className="w-11/12 mx-auto">

                <h1 className="text-2xl text-white mt-3">Introduction</h1>
                <p className="text-textParagraph mr-">TypeScript is an extension of the JavaScript language that adds a powerful type system to help you write safer, more maintainable code. In this article, we'll review the most important tips for writing professional TypeScript code.</p>


                <h1 className="text-2xl text-white mt-3">What is TypeScript</h1>
                <p className="text-textParagraph mr-">TypeScript is an open-source programming language developed by Microsoft. It adds features like static types, cities, and Gee Fos puzzles to JavaScript</p>
                
                <h1 className="text-2xl text-white mt-5 mb-1">Key Features</h1>
                <div className="">
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Early Debugging During Development</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Improving the Developer Experience (DX) with Autocomplete</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Write more maintainable and organized</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>code. Supports the latest JavaScript features</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Excellent integration with development tools like VS Code.</p>
                </div>

                <div className="bg-gradient-to-l from-violet-950 to-orange-950 mt-9 border-backgroundCard rounded-[8px] pl-2">
                    <p className="flex items-center text-amber-700">Note<span className="text-amber-800"><CiTimer /></span></p>
                    <p className="text-textParagraph">Make sure you have a tsconfig.json file to properly configure your TypeScript project</p>
                </div>

                                <h1 className="text-2xl text-white mt-5 mb-1">Best Practices</h1>
                <div className="">
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Use strict types whenever possible.</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>interfaces to define structures</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Avoid using any whenever possible</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>tsconfig.json in strict do option</p>
                    <p className="flex items-center text-textParagraph gap-2 mb-2"> <span className="text-white bg-propele rounded-full p-[2px] "><FaCheck /></span>Break down your code into small, reusable units</p>
                </div>

                <h1 className="text-2xl text-white mt-3">Summary</h1>
                    <p className="text-textParagraph">TypeScript is a pain to make writing 
                        JavaScript safer and more professional. By following these tips, you'll be able to write clean, maintainable code that's less prone to errors.</p>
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