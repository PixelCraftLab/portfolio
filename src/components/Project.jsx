import React, { useState } from "react";
import ProjectDetails from "./ProjectDetails";
import { motion } from "framer-motion";

const Project = ({
  title,
  description,
  subDescription,
  href,
  image,
  tags,
  setPreview,
}) => {
  const [isHidden, setIsHidden] = useState(false);

  return (
    <>
      <motion.div
        className="z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between py-6 sm:py-8 md:py-10 gap-4 sm:gap-6"
        onMouseEnter={() => setPreview && setPreview(image)}
        onMouseLeave={() => setPreview && setPreview(null)}
      >
        <div className="w-full sm:max-w-[75%]">
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-white">
            {title}
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-3 mt-2 text-sand text-xs sm:text-sm">
            {tags.map((tag) => (
              <span
                key={tag.id}
                className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>

        <div className="shrink-0">
          <button
            onClick={() => setIsHidden(true)}
            className="flex items-center gap-1.5 cursor-pointer hover-animation text-sm sm:text-base font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            Read More
            <img src="/assets/arrow-right.svg" className="w-4 h-4 sm:w-5 sm:h-5" alt="Arrow" />
          </button>
        </div>
      </motion.div>

      {isHidden && (
        <ProjectDetails
          title={title}
          description={description}
          subDescription={subDescription}
          image={image}
          tags={tags}
          href={href}
          closeModal={() => setIsHidden(false)}
        />
      )}
    </>
  );
};

export default Project;