import React from 'react'
import Hiding from './Hiding'

function LetsWork() {
  return (
    <section id="lets">
        <div className=" mt-60 max-w-83 mx-auto md:max-w-100 lg:max-w-130 text-center">
            <Hiding title="Let's work together"/>
            <div  data-aos="fade-up"
     data-aos-duration="3000">
            <h2  className=" text-textParagraph mb-10">Do you have an idea or project that you want to turn into reality? i am hero to help</h2>
            <a  href="#" className=" bg-gradient-to-l from-propeleOpacity to-propele px-5 py-3 md:px-7 md:py-4 rounded-full  transition-all text-propeleOpacity">Email me</a>
            </div>
        </div>
    </section>
  )
}

export default LetsWork
