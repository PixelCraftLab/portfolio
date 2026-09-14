import React from 'react'
import GitHubContributionGraph from '../components/GitHubContributionGraph'
import LeetCodeStreekGraph from '../components/LeetCodeStreekGraph'


const Graphs = () => {
  return (
    <div
      className='z-2 c-space my-10 md:my-16 h-full w-full bg-cover bg-center relative rounded-3xl overflow-hidden'
      style={{
        backgroundImage: "url(/assets/coding-pov.png)",
      }}
    >
      <div className='relative h-full w-full py-6 md:py-10'>
        <div className='z-10 h-full space-y-8 md:space-y-12'>
          <LeetCodeStreekGraph />
          <GitHubContributionGraph />
        </div>
      </div>
    </div>
  );
};

export default Graphs