import React from 'react'
import Hiding from './Hiding'

function About() {
return (
    <section id="about me" className="px-2 sm:px-0">
        <div className=" flex flex-col mt-50 md:flex-row gap-20 bg-backgroundCard  max-w-115 md:max-w-200 lg:max-w-280 items-center mx-auto">
            <div data-aos="fade-right" className="  text-center mt-20 mr-0 md:mr-20 md:mt-0  md:text-start ml-0 md:ml-10">
            <h4 className=" text-propeleOpacity pt-10 mt-5 mb-5">About Me</h4>
            <Hiding title="I'm a Developer"/>
            <h2 className="text-propeleOpacity text-2xl my-3">I Developer Application that Help people</h2>
            <p className="text-textParagraph mb-5 mx-10 md:mx-0">I am a passionate Web Developer dedicated to crafting modern, high-performance, 
                and visually stunning web experiences. With a solid foundation 
                in core web technologies and a deep focus on
                modern frameworks, I specialize in turning complex 
                ideas into clean, maintainable code.</p>
            <a href="/cv" target="_blank" rel="noopecer noreferrer" className="bg-propele 
            text-propeleOpacity px-5 py-3 rounded-[10px]
            hover:bg-propeleOpacity
            hover:text-propele transition-all">Download CV</a>

            <div>


            <div className="grid grid-cols-2 max-w-85  mx-auto px-2 md:p-0 lg:grid-cols-4 gap-5  md:m-0 lg:max-w-200">


                <div data-aos="fade-down-right" className="bg-background lg:mb-10 mt-10 h-25 border-[1px] border-borderCard rounded-2xl">
                    <h1 className=" text-4xl  bg-clip-text pt-3 text-transparent bg-gradient-to-t from-propeleOpacity to-propele text-center">2+</h1>
                    <p className=" text-textParagraph text-center">Years Experience</p>
                </div>


                <div data-aos="fade-down-left" className="bg-background lg:mb-10 mt-10 h-25 border-[1px] border-borderCard rounded-2xl">
                    <h1 className=" text-4xl  bg-clip-text pt-3 text-transparent bg-gradient-to-t from-propeleOpacity to-propele text-center">6+</h1>
                    <p className=" text-textParagraph text-center">Project Completed </p>
                </div>


                <div data-aos="fade-down-right" className="bg-background lg:mt-10 md:mb-10 h-25 border-[1px] border-borderCard rounded-2xl">
                    <h1 className=" text-4xl  bg-clip-text pt-3 text-transparent bg-gradient-to-t from-propeleOpacity to-propele text-center">4+</h1>
                    <p className=" text-textParagraph text-center">Happy Clerts</p>
                </div>


            

                <div data-aos="fade-down-left" className="bg-background lg:mt-10 md:mb-10 h-25 border-[1px] border-borderCard rounded-2xl">
                    <h1 className=" text-4xl  bg-clip-text pt-3 text-transparent bg-gradient-to-t from-propeleOpacity to-propele text-center">5+</h1>
                    <p className=" text-textParagraph text-center">Technologies</p>
                </div>


            </div>
            </div>


            </div>
            <div  data-aos="fade-left"  className=" w-50 md:w-180 md:mr-5 my-10">
            <img src="/about.jpg"  className=" rounded-2xl"/>
            </div>
        </div>
    </section>
)
}

export default About
