import React from 'react'
import Cardservices from './Cardservices'
import Hiding from './Hiding'

function Services() {
  return (
    <section id="services">
    <div className="pt-1">
        <div className="text-center mt-50 mb-15">
            <Hiding title="What do I offer?"/>
        </div>
        <div className="grid grid-cols-1 px-2 sm:px-0 md:grid-cols-2 lg:grid-cols-3 mb-10 max-w-90 sm:max-w-115 md:max-w-180 lg:max-w-270 gap-y-10 gap-10  mx-auto">
               <div data-aos="fade-up-right" className="bg-backgroundCard  lg:ml-3 border-[3px] rounded-2xl border-borderCard overflow-hidden">
            <div className=" w-full h-1  m-0  bg-gradient-to-l from-propeleOpacity to-propele"/>
            <Cardservices title="Frontend Developer" description=" involves designing and transforming ideas into clean and attractive code using the latest web technologies to ensure an ideal user experience."/>
        </div>
        <div data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000" className="bg-backgroundCard border-[3px] rounded-2xl border-borderCard overflow-hidden">
            <div className=" w-full h-1  m-0  bg-gradient-to-l from-propeleOpacity to-propele"/>
            <Cardservices title="Smart Responsive" description="Flexible programming makes your site adapt automatically and surprisingly intelligently to smartphones, tablets, and large screens."/>
        </div>
                <div data-aos="fade-up-left" className="bg-backgroundCard lg:mr-3 border-[3px] rounded-2xl border-borderCard overflow-hidden">
            <div className=" w-full h-1  m-0  bg-gradient-to-l from-propeleOpacity to-propele"/>
            <Cardservices title="Live Interfaces" description="Add dynamic and interactive touches that enhance your site's appeal and impress your visitors thanks to the use of advanced JavaScript skills"/>
        </div>

        </div>
    </div>
    </section>
  )
}

export default Services
