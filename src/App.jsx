import React from 'react'
import Navbar from './sections/Navbar.jsx'
import Hero from "./sections/Hero.jsx"
import About from './sections/About.jsx';
import Projects from './sections/Projects.jsx';
import Graphs from './sections/Graphs.jsx';
import SplashCursor from './components/SplashCursor.jsx';
import Certification from './sections/Certification.jsx';
import Experience from './sections/Experience.jsx';

const App = () => {
  return (
    <div className="w-full max-w-7xl mx-auto overflow-x-clip">
      <div className="fixed inset-0 z-[1] pointer-events-none">
        <SplashCursor
          baseThickness={19}
          colors={["#5227FF", "#06a597"]}
        />
      </div>
      <Navbar />
      <section id="home" className="w-full overflow-hidden"><Hero /></section>
      <section id="about" className="w-full"><About /></section>
      <section id="graphs" className="w-full"><Graphs /></section>
      <section id="experience" className="w-full"><Experience /></section>
      <section id="projects" className="w-full"><Projects /></section>
      <section id="certifications" className="w-full"><Certification /></section>
      <div className='p-8 sm:p-14'></div>
      
      
      



      {/* <CustomCursor/> */}

      {/* <Hero />
    <About/>
    <Graphs/>
    <Projects/>
    <CustomCursor/> */}




      {/* experience */}
      {/* contact */}
      {/* footer */}
    </div>


  );
};

export default App;