"use client"

import { useState } from "react"
import { CiMenuFries } from "react-icons/ci"
import { navLink } from "../constants/nav.links"
import { FiX } from "react-icons/fi";
import Link from "next/link"

function Mobilenav() {

    const [isopen, setIsopen] = useState<boolean>(false)

    const togglemenu = ()=>{
    setIsopen(!isopen)
    }

  return (
    <>
    <div className=" text-propeleOpacity flex md:hidden cursor-pointer md:cursor-none text-3xl pr-4" onClick={togglemenu}>
        {!isopen ? <CiMenuFries /> : <FiX />}
    </div>
    <figure className={` absolute rounded-md right-2 origin-top top-20 ${
        isopen
        ?"scale-y-100 opacity-100 visible"
        :"scale-y-50 opacity-0 hidden"
        } w-auto bg-backgroundCard p-3 transition-all z-50`}>
        <nav className=" w-full h-full flex flex-col space-y-2 capitalize font-normal tracking-wide">
            {navLink.map((link, index)=>(

            <Link href={link.id} key={index} className=" text-propeleOpacity py-1 px-2 transition-all rounded-md hover:bg-borderCard" onClick={togglemenu}>{link.name}</Link>
            ))}
        </nav>
    </figure>
    </>
  )
}

export default Mobilenav
