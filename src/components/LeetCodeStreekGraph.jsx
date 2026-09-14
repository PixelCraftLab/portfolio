import React from 'react'
import { motion } from 'framer-motion'

const LeetCodeStreekGraph = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      className="w-full"
    >
      <a 
        className='inline-block cursor-pointer'
        target='_blank'
        rel="noreferrer"
        href='https://leetcode.com/u/VishalKumarGowda/'
      >
        <h2 className='my-3 md:my-5 text-2xl sm:text-3xl md:text-4xl font-bold hover:text-blue-400 transition-colors'>
          LeetCode
        </h2>
      </a>
      
      <div className="w-full overflow-x-auto pb-3">
        <a 
          className='inline-block cursor-pointer min-w-[300px]'
          target='_blank'
          rel="noreferrer"
          href='https://leetcode.com/u/VishalKumarGowda/'
        >
          <img 
            className='cursor-pointer transform transition-transform duration-300 ease-in-out hover:scale-[1.02] max-w-full h-auto rounded-xl shadow-lg'
            src="https://leetcard.jacoblin.cool/VishalKumarGowda?ext=heatmap" 
            alt="LeetCode Heatmap"
          />
        </a>
      </div>
    </motion.div>
  )
}

export default LeetCodeStreekGraph