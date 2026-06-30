import React from 'react'
import { MdOutlineMail } from "react-icons/md";
import { FaFacebook, FaGithub, FaLocationArrow, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { FaLocationDot, FaXTwitter } from 'react-icons/fa6';
import { MdOutlineTimer } from "react-icons/md";
import { RiLinkedinFill } from 'react-icons/ri';
import { BsInstagram } from 'react-icons/bs';

function Contact() {
  return (
    <section id="contact">
        <div>


        <div className="max-w-90 sm:max-w-100 md:max-w-170 lg:max-w-240 mx-auto">

            <p data-aos="fade-up" className="text-propele text-center mt-30">Contact</p>
            <h1 data-aos="fade-up" className="text-3xl text-center text-propeleOpacity">Let's Work Together</h1>
            <p data-aos="fade-up" className="text-center text-textParagraph mb-5">Have a project in mind or want to say hello? Feel free to reach out!</p>
   
        <div className="grid grid-cols-1 px-2 sm:px-0 lg:gap-8 lg:grid-cols-2">

            <div className="">
                <div id="ema" data-aos="flip-up" className="flex mb-3 rounded-[7px] gap-2 bg-backgroundCard p-3 ">
                    <div className="text-3xl text-propele">
                    <MdOutlineMail />
                    </div>
                    <div className=" text-propeleOpacity">
                    <h1>Email</h1>
                    <p>dbjihbi@gmail.com</p>
                    </div>
                </div>


                <div  data-aos="flip-up" className="flex mb-3 rounded-[7px] gap-2 bg-backgroundCard p-3 ">
                    <div className="text-3xl text-propele">
                    <FaPhoneAlt />
                    </div>
                    <div className=" text-propeleOpacity">
                    <h1>Phone</h1>
                    <p>+966 59 618 8934</p>
                    </div>
                </div>


                <div  data-aos="flip-up" className="flex mb-3 rounded-[7px] gap-2 bg-backgroundCard p-3 ">
                    <div className="text-3xl text-propele">
                    <FaLocationDot/>
                    </div>
                    <div className=" text-propeleOpacity">
                    <h1>Location</h1>
                    <p>Makkah, Saudi Arabia</p>
                    </div>
                </div>


                <div  data-aos="flip-up" className="flex mb-3 rounded-[7px] gap-2 bg-backgroundCard p-3 ">
                    <div className="text-3xl text-propele">
                    <MdOutlineTimer />
                    </div>
                    <div className=" text-propeleOpacity">
                    <h1>Availability</h1>
                    <p>Open to new opportunities</p>
                    </div>
                </div>
            </div>


            <div>

            <div className="mt-10 lg:mt-0 gap-y-3">
                <form className="flex flex-col">
                <input data-aos="zoom-in-down" className="bg-backgroundCard text-textParagraph border-[2px] border-borderCard h-17 rounded-[5px] pl-2 mb-3 focus:outline-none" type="text" placeholder="Your Name" />
                <input data-aos="zoom-in-down" className="bg-backgroundCard text-textParagraph border-[2px] border-borderCard h-17 rounded-[5px] pl-2 mb-3 focus:outline-none" type="email" placeholder="Your Email" />
                <input data-aos="zoom-in-down" className="bg-backgroundCard text-textParagraph border-[2px] border-borderCard pl-2 mb-3 h-17 pb-35 pt-7 rounded-[5px] focus:outline-none " type="text" placeholder="Your Message" />
                <div data-aos="zoom-in-down" className="flex text-center flex-row">
                <button className="flex items-center h-14 w-full rounded-[5px] bg-propele hover:bg-purple-800 justify-center text-propeleOpacity transition-all" type="submit">Send Message <FaLocationArrow /> </button>
                </div>
                </form>
            </div>

            </div>




        </div>


        <div className="flex justify-center mt-15 ">
                        <div className="flex text-2xl gap-5 justify-center text-propeleOpacity transition-all">
                        <span data-aos="fade-down" className="hover:text-propele transition-all"><a href="https://wa.me/qr/V4DM7L5CR6JDO1" target="_blank" rel="noopener noreferrer"><FaWhatsapp  /></a></span>
                        <span  data-aos="fade-up" className="hover:text-propele transition-all"><a href="https://www.linkedin.com/in/إبراهيم-undefined-0916253b4?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer"><RiLinkedinFill /></a></span>
                        <span data-aos="fade-down" className="hover:text-propele transition-all"> <a href="https://www.facebook.com/profile.php?id=61570615968005&mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer"><FaFacebook /></a></span>
                        <span  data-aos="fade-up" className="hover:text-propele transition-all"><a href="https://x.com/brhym381911" target="_blank" rel="noopener noreferrer"><FaXTwitter /></a></span>
                        <span data-aos="fade-down" className="hover:text-propele transition-all"><a href="https://www.instagram.com/hwswy482?igsh=MXZyaDlrMnZrYzBseQ==" target="_blank" rel="noopener noreferrer"><BsInstagram /></a></span>
                        </div>
        </div>
        </div>
</div>
    </section>
  )
}

export default Contact
