import React from 'react'
import { motion } from 'framer-motion'

const GitHubContributionGraph = () => {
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
        href='https://github.com/PixelCraftLab'
      >
        <h2 className='font-bold my-3 md:my-5 text-2xl sm:text-3xl md:text-4xl hover:text-blue-400 transition-colors'>
          GitHub Contributions
        </h2>
      </a>

      <div className="w-full overflow-x-auto pb-4">
        <a 
          className='inline-block cursor-pointer min-w-[650px]'
          target='_blank'
          rel="noreferrer"
          href='https://github.com/PixelCraftLab'
        >
          <img 
            className='mb-4 transform transition-transform duration-300 ease-in-out hover:scale-[1.02] max-w-full h-auto p-4 bg-black/40 rounded-2xl border border-white/10'
            src="https://ghchart.rshah.org/PixelCraftLab" 
            alt="GitHub Contribution Calendar"
          />
        </a>
      </div>
    </motion.div>
  )
}

export default GitHubContributionGraph