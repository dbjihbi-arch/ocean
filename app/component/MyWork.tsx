import Project from "./Project"



function MyWork() {
  return (
    <section id="my work">
      
          <p data-aos="fade-up" className="text-center text-propele mt-30 pt-25">projects</p>
          <h1 data-aos="fade-up" className="text-center text-propeleOpacity text-3xl mb-10">My Recent Work</h1>
        <div className="max-w-90 grid grid-cols-1 gap-y-10 md:grid-cols-2 md:max-w-200 lg:grid-cols-3 lg:max-w-280 gap-1  mx-auto">



        <div data-aos="fade-up" className=" shadow-2xs shadow-propele max-w-85 pt-4 px-4 rounded-2xl bg-backgroundCard mx-auto">

          <div>
          <Project imageUrl="/Adventure.jpg" name="Adventure" description="An interactive website combining travel planning and adventure" link="https://abven.vercel.app/"/>
          <div className=" pb-3 pt-2 flex gap-3">
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">Next.js</p>
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">JavaScript</p>
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">Tailwind Css</p>
          </div>
          </div>

        </div>


        

                <div data-aos="fade-up" className=" shadow-2xs shadow-propele max-w-85 pt-4 px-4 rounded-2xl bg-backgroundCard mx-auto">

          <div>
          <Project imageUrl="/EduBridge.jpg" name="EduBridge" description="An interactive website offering high-quality paid training courses" link="https://edubridge-blue.vercel.app/"/>
          <div className=" pb-3 pt-2 flex gap-3">
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">Next.js</p>
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">TypeScript</p>
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">Tailwind Css</p>
          </div>
          </div>

        </div>




                                  <div data-aos="fade-up" className=" shadow-2xs shadow-propele max-w-85 pt-4 px-4 rounded-2xl bg-backgroundCard mx-auto">

          <div>
          <Project imageUrl="/Dashbord.png" name="Dashbord" description="A smart dashboard to track sales, manage students, and provide user support" link=" https://dbjihbi-arch.github.io/dash/"/>
          <div className=" pb-3 pt-2 flex gap-3">
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">Html</p>
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">Css</p>
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">JavaScript</p>
          </div>
          
          </div>

        </div>





                        <div data-aos="fade-up" className=" shadow-2xs shadow-propele max-w-85 pt-4 px-4 rounded-2xl bg-backgroundCard mx-auto">

          <div>
          <Project imageUrl="/Nike.png" name="Nike" description="A smart dashboard to track sales, manage students, and provide user support" link=" https://dbjihbi-arch.github.io/nike/"/>
          <div className=" pb-3 pt-2 flex gap-3">
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">Html</p>
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">Css</p>
            <p className="bg-background text-propeleOpacity px-2 mt-2 rounded-[5px]">JavaScript</p>
          </div>
          
          </div>

        </div>





        </div>
    </section>
  )
}

export default MyWork
