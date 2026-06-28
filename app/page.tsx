
import Image from "next/image";
import Heder from "./component/Heder";
import Hiding from "./component/Hiding";
import Hero from "./component/Hero";
import About from "./component/About";
import Services from "./component/Services";
import Skills from "./component/Skills";
import MyWork from "./component/MyWork";
import LetsWork from "./component/LetsWork";
import Blog from "./component/Blog";
import Contact from "./component/Contact";
import Footer from "./component/Footer";

export default function Home() {
  return (
    <div >
      <main >
        <Heder/>
        <Hero/>
        <About/>
        <Services/>
        <Skills/>
        <MyWork/>
        <LetsWork/>
        <Blog/>
        <Contact/>
        <Footer/>
      </main>
    </div>
  );
}
