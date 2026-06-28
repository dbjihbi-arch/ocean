import React from 'react'
import CardSkils from './CardSkils'

function Skills() {
return (
    <section id="my skills">
        <div className= "mt-40 max-w-90 sm:max-w-120 pb-10 px-2 md:max-w-200 lg:max-w-270 mx-auto">

            <h1 data-aos="fade-up" className="text-center text-propeleOpacity text-3xl pt-25 ">My Skills</h1>
            <p data-aos="fade-up" className="text-center text-textParagraph mb-10">Technologies I work with to build modern apps.</p>

        
            <h2 data-aos="fade-right" className="text-propele text-[23px] mb-2">Frontend</h2>
            <div className="grid grid-cols-2 lg:grid-cols-7 md:grid-cols-4 gap-3">

            <div data-aos="zoom-in-up" className="bg-backgroundCard flex flex-col items-center rounded-[10px] border-[2px] border-borderCard py-5 ">              
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" className="w-15 " />
            <CardSkils name="Html"/>
            </div>
            <div data-aos="zoom-in-up" className="bg-backgroundCard flex flex-col items-center rounded-[10px] border-[2px] border-borderCard py-5 ">              
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" className="w-15" />
            <CardSkils name="Css"/>
            </div>
            <div data-aos="zoom-in-up" className="bg-backgroundCard flex flex-col items-center rounded-[10px] border-[2px] border-borderCard py-5 ">              
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" className="w-15" />
            <CardSkils name="JavaScript"/>
            </div>
            <div data-aos="zoom-in-up" className="bg-backgroundCard flex flex-col items-center rounded-[10px] border-[2px] border-borderCard py-5 ">              
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" className="w-15" />
            <CardSkils name="React"/>
            </div>
            <div data-aos="zoom-in-up" className="bg-backgroundCard flex flex-col items-center rounded-[10px] border-[2px] border-borderCard py-5 ">              
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" className="w-15" />
            <CardSkils name="TypeScript"/>
            </div>
            <div data-aos="zoom-in-up" className="bg-backgroundCard flex flex-col items-center rounded-[10px] border-[2px] border-borderCard py-5 ">              
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" className="w-15" />
            <CardSkils name="Next.Js"/>
            </div>
            <div data-aos="zoom-in-up" className="bg-backgroundCard flex flex-col items-center rounded-[10px] border-[2px] border-borderCard py-5 ">              
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" className="w-15" />
            <CardSkils name="Tailwind Css"/>
            </div>
        </div>
        
        <h2 data-aos="fade-right" className="text-propele text-[23px] mt-5 mb-2">Tools</h2>
        <div className="grid grid-cols-2 lg:grid-cols-7 md:grid-cols-4 gap-3">
            <div data-aos="zoom-in-up" className="bg-backgroundCard flex flex-col items-center rounded-[10px] border-[2px] border-borderCard py-5 ">              
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" className="w-15" />
            <CardSkils name="Git"/>
            </div>
            <div data-aos="zoom-in-up" className="bg-backgroundCard flex flex-col items-center rounded-[10px] border-[2px] border-borderCard py-5 ">              
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" className="w-15" />
            <CardSkils name="GitHub"/>
            </div>
            <div data-aos="zoom-in-up" className="bg-backgroundCard flex flex-col items-center rounded-[10px] border-[2px] border-borderCard py-5 ">              
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" className="w-15" />
            <CardSkils name="VS code"/>
            </div>
        </div>

        </div>
    </section>
)
}

export default Skills
