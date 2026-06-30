import React from 'react'
import { IoIosArrowBack } from "react-icons/io";
import { navLink } from '../constants/nav.links'
import Mobilenav from './Mobilenav';
import Link from 'next/link';

function Heder() {
return (
    <header id="contact" className=" bg-background/40 z-50 fixed  top-0 left-0 w-full border border-white/10 backdrop-blur-md ">
        <div className="py-2 max-w-300 mx-auto flex items-cente justify-between md:justify-between">

        <img src="/logo.png" width={200}/>
        <nav className="hidden md:flex gap-3 lg:gap-6 items-center justify-between capitalize">
            
            {navLink.map((link,index)=>(
                
                <a key={index} href={link.id} className="text-propeleOpacity hover:text-propele transition-all">
                    {link.name}
                </a>

))}

        </nav>
        <div className="flex items-center">
                {/* <Link href="#" className=" hidden sm:flex ml-20% px-4 py-1 text-propeleOpacity md:px-7 md:py-2 rounded-2xl mr-4 border-2 border-propele flex items-center">عربي <IoIosArrowBack  /></Link> */}
            <Mobilenav/>
        </div>
        </div>
    </header>
)
}

export default Heder
