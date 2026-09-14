import { useEffect, useRef } from "react";
import FlipWords from "./Flip"
import {motion} from "framer-motion"






const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.4
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 60 },
  show: { 
    opacity: 1, 
    y: 40,
    transition: { duration: 1.5, ease: "easeInOut" }
  }
};

const  HeroText = () => {
    
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col z-10 w-full max-w-full"
    >
      <motion.h1
        variants={item}
        className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-3 sm:mb-5 mt-20 sm:mt-24 md:mt-28 text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-blue-500 tracking-tight z-10"
      >
        Welcome to My World!
      </motion.h1>

      <motion.h1
        variants={item}
        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-blue-500 tracking-wide z-10 mb-3"
      >
        Hey there, I'm Vishal Kumar Gowda
      </motion.h1>

      <motion.div variants={item} className="z-10 flex flex-col items-start">
        <motion.p
          variants={item}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-neutral-200 via-white to-white z-20 leading-tight"
        >
          A Developer🧑‍💻 <br /> Dedicated to Crafting
        </motion.p>

        <motion.div
          variants={item}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-white animate-pulse z-20 my-1"
        >
          <FlipWords />
        </motion.div>

        <motion.p
          variants={item}
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white z-10 animate-pulse mt-1"
        >
          Solutions!
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

export default HeroText