import CopyEmailButton from "../components/CopyEmailButton"
import { Frameworks } from "../components/Framework"
import { motion } from "framer-motion"
import { useRef, useEffect, useState } from "react";
import CircularGallery from '../components/CircularGallery'
import { Link } from "lucide-react";

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 80,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 1.2,
            ease: "easeOut"
        }
    }
};









export const About = () => {

    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        const audio = audioRef.current;


    }, []);

    const toggleAudio = () => {
        const audio = audioRef.current;

        if (!audio) return;

        if (isPlaying) {
            audio.pause();
            setIsPlaying(false);
        } else {
            audio.play();
            setIsPlaying(true);
        }
    };

    return (



        <section className="z-2 relative c-space section-spacing">
            <section
                style={{
                    backgroundImage: "url(/assets/projects/StarsImg.png)",
                    backgroundSize: "cover",
                }}
            >

                {/* <img
            src="/assets/projects/StarsImg.png"   
            alt="stars"
            className="absolute inset-0 w-full h-170 object-cover z-10 animate-pulse"
        /> */}

                <motion.h2
                    className="text-heading"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.5 }}
                >
                    About Me
                </motion.h2>

                <motion.div
                    className="grid grid-cols-1 gap-4 md:grid-cols-6 mt-8 sm:mt-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.4
                            }
                        }
                    }}
                >
                    <motion.div
                        className="relative grid-1 flex flex-col justify-end !bg-transparent p-4 sm:p-6"
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <img
                            src="assets/projects/SelfImg.png"
                            alt="Vishal"
                            className="w-36 sm:w-44 md:w-48 mx-auto mb-6 border border-white/20 rounded-4xl object-cover shadow-lg"
                        />
                        <div className="flex justify-center md:justify-start gap-4 sm:gap-5 mb-3">
                            <a href="https://www.linkedin.com/in/vishal-kumar-gowda-686729379/" target="_blank" rel="noreferrer">
                                <img
                                    src="/assets/socials/linkedIn.svg"
                                    className="w-9 sm:w-10 cursor-pointer border border-white/20 rounded-4xl hover:scale-110 transition-transform"
                                    alt="LinkedIn"
                                />
                            </a>

                            <a href="https://www.instagram.com/vishal_k_gowda_sk/" target="_blank" rel="noreferrer">
                                <img
                                    src="/assets/socials/instagram.svg"
                                    className="w-9 sm:w-10 cursor-pointer border border-white/20 rounded-4xl hover:scale-110 transition-transform"
                                    alt="Instagram"
                                />
                            </a>

                            <a href="https://wa.me/918088833875?text=Hi%20Vishal,%20I%20saw%20your%20portfolio." target="_blank" rel="noreferrer">
                                <img
                                    src="/assets/socials/whatsApp.svg"
                                    className="w-9 sm:w-10 cursor-pointer border border-white/20 rounded-4xl hover:scale-110 transition-transform"
                                    alt="WhatsApp"
                                />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="grid-2 bg-transparent p-4 sm:p-6 flex flex-col justify-center"
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                            I focus on building clean, scalable applications and solving problems that go beyond just writing code.
                            I've worked on projects involving realworld problem solving—always with an emphasis on performance, usability, and maintainability. I'm particularly interested in building applications that combine good design with strong backend logic.
                            What sets me apart is my approach: I don't just build features, I think about why they matter, how they scale, and how users experience them. I enjoy learning new technologies quickly and applying them in practical ways.
                            I also gained hands-on experience leading a social impact startup project for about 6 months. I was responsible for designing the system, planning features, coordinating the development team, and making sure everything was done on time. This experience helped me improve my problem-solving, planning, and execution skills, which I am excited to bring to this in your project.
                            I always focus on strengthening my skills.
                        </p>
                    </motion.div>

                    <motion.div
                        className="border-2 border-white grid-default-color grid-5 via-black relative overflow-hidden flex flex-col lg:flex-row items-center justify-between p-6 sm:p-8 gap-4"
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <div className="z-10 w-full lg:w-[58%]">
                            <p className="headText text-lg font-bold text-white mb-2">Tech Stack:</p>
                            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed space-y-1">
                                <span className="text-neutral-200 font-semibold">Core CS:</span> Data Structures & Algorithms, Object-Oriented Design, Concurrency & Asynchronous Programming, Software Design<br />
                                <span className="text-neutral-200 font-semibold">Languages:</span> Python, JavaScript, HTML, CSS<br />
                                <span className="text-neutral-200 font-semibold">Frameworks & Libraries:</span> React, Node.js, Express.js, FastAPI, Pandas, NumPy, OpenCV, Matplotlib, Seaborn<br />
                                <span className="text-neutral-200 font-semibold">Cloud & DevOps:</span> Azure, Docker, Git/GitHub, GitHub Actions, Virtualisation<br />
                                <span className="text-neutral-200 font-semibold">AI / ML:</span> Machine Learning, LLMs, RAG, Hugging Face, OpenAI API, MCP<br />
                                <span className="text-neutral-200 font-semibold">APIs & Tools:</span> REST APIs
                            </p>
                        </div>
                        <div className="relative lg:absolute lg:inset-y-0 lg:end-0 w-full lg:w-[42%] h-56 sm:h-64 lg:h-full flex items-center justify-center overflow-hidden pointer-events-none">
                            <Frameworks />
                        </div>
                    </motion.div>

                    <motion.div
                        className="grid-special-color grid-4 mb-4 sm:mb-10 p-6 flex flex-col justify-center"
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <div className="flex flex-col items-center justify-center gap-4 size-full">
                            <p className="text-center headtext text-base sm:text-lg font-medium">Do you want to start a project together?</p>
                            <CopyEmailButton />
                        </div>
                    </motion.div>
                </motion.div>

                <div className="col-span-1 md:col-span-6 w-full max-w-full h-[260px] sm:h-[300px] md:h-[340px] relative mb-10 overflow-hidden">
                    <CircularGallery
                        textColor="#ffffff"
                        bend={0}
                        borderRadius={0.05}
                        scrollSpeed={1.5}
                        scrollEase={0.05}
                    />
                </div>







                {/* <audio ref={audioRef} preload="auto" loop>
                <source src="/audio/intro.mp3" type="audio/mpeg" />
            </audio>
            <button
                onClick={toggleAudio}
                className="fixed bottom-6 right-6 
            bg-purple-600 hover:bg-purple-700 
            text-white px-5 py-3 rounded-full 
            shadow-lg z-50 transition"
            >
                {isPlaying ? "Pause Intro" : " Play Intro"}
            </button> */}
            </section>
        </section>

    )
}


export default About;