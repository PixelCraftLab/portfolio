import {motion, useScroll, useSpring, useTransform} from "motion/react"

const ParallaxBackground = () => {
    const {scrollYProgress} = useScroll();
    const x = useSpring(scrollYProgress, { damping: 60 });
    const mountain3Y = useTransform(x,[0, 0.5], ["0%", "70%"]);
    const planetsY = useTransform(x,[0, 0.5], ["0%", "-20%"]);
    const mountain2Y = useTransform(x,[0, 0.5], ["0%", "30%"]);
    const mountain1Y = useTransform(x,[0, 0.5], ["0%", "0%"]);

const imageX = useTransform(
  scrollYProgress,
  [0, 0.5],
  ["0%", "100%"]   

);


const imageXSpring = useSpring(imageX, { damping: 50 });




  return (
    <section className="absolute inset-0 bg-black/40">
      <div className="relative h-screen overflow-hidden">

        
        <div
          className="absolute inset-0 w-full h-screen -z-50 animate-pulse"
          style={{
            backgroundImage: "url(/assets/sky.jpg)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
          }}
        />

          
        
        <motion.div
          className="absolute inset-0  -z-40"
          style={{
            backgroundImage: "url(/assets/mountain-3.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            y: mountain3Y,
          }}
        />


      
        <motion.div
          className="absolute inset-0  "
          style={{
            backgroundImage: "url(/assets/planets.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            y: planetsY,
          }}
        />

      
        <motion.div 
          className="absolute inset-0  -z-20"
          style={{
            backgroundImage: "url(/assets/mountain-2.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            y: mountain2Y,
          }}
        />

        
        <motion.div
          className="absolute inset-0  -z-10"
          style={{
            backgroundImage: "url(/assets/mountain-1.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            y: mountain1Y,
          }}
        />

        <motion.img
          src="/assets/projects/VishalImg.png"
          alt="Vishal Kumar Gowda"
          className="z-1 absolute bottom-0 right-0 sm:right-2 md:right-6 lg:right-12 xl:right-16 w-44 sm:w-56 md:w-72 lg:w-[460px] xl:w-[520px] max-h-[70vh] object-contain pointer-events-none opacity-50 sm:opacity-75 md:opacity-100"
          style={{ x: imageXSpring }}
        />





      </div>
    </section>
  )
}

export default ParallaxBackground
