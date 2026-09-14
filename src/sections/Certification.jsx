// import React from 'react'

// const Certification = () => {
//     return (
//         <div>
//             <div 
//             className='text-4xl mb-15'
//             >
//                 Certifications
//             </div>
//             <BounceCards
//                 className="z-10 ml-60 custom-bounceCards"
//                 images={images}
//                 containerWidth={500}
//                 containerHeight={250}
//                 animationDelay={0.6}
//                 animationStagger={0.09}
//                 easeType="elastic.out(1, 0.5)"
//                 transformStyles={transformStyles}
//                 enableHover
//             />
//         </div>
//     )
// }

// export default Certification

// import BounceCards from '../components/BounceCards'

// const images = [
//     "https://drive.google.com/file/d/1EtZM2rY1uZOiOrY8KoSINZPF4XaspXDx/view?usp=sharing",
//     "https://picsum.photos/500/500?grayscale",
//     "https://picsum.photos/600/600?grayscale",
//     "https://picsum.photos/700/700?grayscale",
//     "https://picsum.photos/300/300?grayscale"
// ];

// const transformStyles = [
//     "rotate(5deg) translate(-150px)",
//     "rotate(0deg) translate(-70px)",
//     "rotate(-5deg)",
//     "rotate(5deg) translate(70px)",
//     "rotate(-5deg) translate(150px)"
// ];


//card slide motion code below 
//
//


// import CardSwap, { Card } from '../components/CardSwap'
import { motion } from "framer-motion"


// import React from 'react'

// const Certification = () => {
//     return (
//         <div
//             className='mr-40 mt-20 '
//         >

//             <motion.h2 className="text-heading "
//                 initial={{ opacity: 0, x: -100 }}
//                 whileInView={{ opacity: 1, x: 100 }}
//                 transition={{ duration: 2.2, ease: "easeOut" }}
//                 viewport={{ once: true, amount: 0.5 }}>
//                 Certifications
//             </motion.h2>
//             <div className='h-4'>

//             </div>
//             <span
//                 className='ml-15 position relative'
//             >
//                 The certificates i have investe time are not just compleate coures then get it,<br></br>
//                 <span className='ml-15'></span>
//                 Every certification here marks time invested in understanding a concept <br></br>
//                 {/* not just passing an assessment. I pursue courses to strengthen the skills <br></br>
//                 I use in real projects, explore new technologies, and build a deeper foundation. <br></br>
//                 Each one reflects a step in continuous learning, backed by hands-on practice <br></br>
//                 and curiosity rather than collecting credentials. */}
//             </span>

//             <div className='position absolute'

//                 style={{ height: '600px', position: 'relative' }}>
//                 <CardSwap

//                     cardDistance={50}
//                     verticalDistance={70}
//                     delay={4000}
//                     pauseOnHover={true}

//                 >
//                     <Card>
//                         <h2>#1</h2>
//                         <img src='/assets/Certifications/AntropicAgent.png'>

//                         </img>
//                     </Card>
//                     <Card>
//                         <h2>#2</h2>
//                         <img src='/assets/Certifications/ClaudeCodeInAction.png'>
//                         </img>
//                     </Card>
//                     <Card>
//                         <h2>#3</h2>
//                         <img src='/assets/Certifications/AntropicAPI.png'>
//                         </img>
//                     </Card>
//                     <Card>
//                         <h2>#4</h2>
//                         <img src='/assets/Certifications/MCPAntropic.png'>
//                         </img>
//                     </Card>
//                 </CardSwap>
//             </div>
//         </div>
//     )
// }

// export default Certification

import React from 'react'

const Certification = () => {
    return (
        <div className="c-space my-10 md:my-16 w-full">
            <motion.h2
                className="text-heading mb-8 sm:mb-12"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.5 }}
            >
                Certifications
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 place-items-center">
                <div className="w-full flex justify-center p-3 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-400/40 transition-colors">
                    <img className="h-52 sm:h-60 w-auto max-w-full object-contain hover:scale-105 transition-transform duration-300" src="/assets/Certifications/AntropicAgent.png" alt="Anthropic Agent" />
                </div>
                <div className="w-full flex justify-center p-3 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-400/40 transition-colors">
                    <img className="h-52 sm:h-60 w-auto max-w-full object-contain hover:scale-105 transition-transform duration-300" src="/assets/Certifications/ClaudeCodeInAction.png" alt="Claude Code in Action" />
                </div>
                <div className="w-full flex justify-center p-3 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-400/40 transition-colors">
                    <img className="h-52 sm:h-60 w-auto max-w-full object-contain hover:scale-105 transition-transform duration-300" src="/assets/Certifications/AntropicAPI.png" alt="Anthropic API" />
                </div>
                <div className="w-full flex justify-center p-3 bg-white/5 rounded-2xl border border-white/10 hover:border-blue-400/40 transition-colors">
                    <img className="h-52 sm:h-60 w-auto max-w-full object-contain hover:scale-105 transition-transform duration-300" src="/assets/Certifications/MCPAntropic.png" alt="MCP Anthropic" />
                </div>
            </div>
        </div>
    )
}

export default Certification