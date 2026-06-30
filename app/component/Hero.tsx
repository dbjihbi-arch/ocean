import React from 'react'
import { FaFacebookF, FaGithub, FaWhatsapp } from "react-icons/fa";
import { RiLinkedinFill } from "react-icons/ri";
import Hiding from './Hiding'
import { FaXTwitter } from 'react-icons/fa6';
import { BsInstagram } from 'react-icons/bs';

function Hero() {
  return (
      <section id="hero" className="">
        <div className=" flex flex-col mt-25 items-center gap-20 pt0 md:pt-20 lg:pt-0 max-w-295 mx-auto md:flex-row ">
          <div className="  md:flex md:pl-2 flex items-center ">

            <div className="text-center mt-35 md:mt-0 px-10 md:p-0 md:text-start">
          <Hiding title="Hello it's me IBRAHIM and i'm a Frontend"/>
          <p data-aos="fade-up"data-aos-duration="3000" className="text-textParagraph sm:text-2xl mt-3 mb-5">
            I turn ideas into real websites.Specializing in building user interfaces and developing fast, responsive websites with the latest technologies and high-performance capabilities.
          </p>
          <div data-aos="fade-up"data-aos-duration="3000">
          <a  href="#lets" className="text-propeleOpacity bg-gradient-to-l from-gridi to-propele px-5 py-3 md:px-7 md:py-4 rounded-full  transition-all">Start your project now</a>
          </div>
                      <div data-aos="fade-up"data-aos-duration="3000" className=" mt-8 gap-3 flex flex-row justify-center md:justify-start text-2xl gap-y-2 mr-3 text-propeleOpacity transition-all">
              <span className="hover:text-propele transition-all"><a href="https://wa.me/qr/V4DM7L5CR6JDO1" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a></span>
              <span className="hover:text-propele transition-all"><a href="https://www.linkedin.com/in/إبراهيم-undefined-0916253b4?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer"><RiLinkedinFill /></a></span>
              <span className="hover:text-propele transition-all"> <a href="https://www.facebook.com/profile.php?id=61570615968005&mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a></span>
              <span className="hover:text-propele transition-all"><a href="https://x.com/brhym381911" target="_blank" rel="noopener noreferrer"><FaXTwitter /></a></span>
              <span className="hover:text-propele transition-all"><a href="https://www.instagram.com/hwswy482?igsh=MXZyaDlrMnZrYzBseQ==" target="_blank" rel="noopener noreferrer"><BsInstagram /></a></span>
            </div>
            </div>

          </div>


          <div data-aos="zoom-in-up">
          <img src="/coding-29.png"
          className=" hidden sm:flex w-100 md:w-350"
          />
          </div>
        </div>
      </section>
  )
}

export default Hero
