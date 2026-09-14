import React from "react";
import { motion } from "framer-motion";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  tags,
  href,
  closeModal,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/75 backdrop-blur-sm">
      <motion.div
        className="relative max-w-2xl w-full max-h-[85vh] sm:max-h-[80vh] overflow-y-auto border shadow-2xl rounded-2xl bg-gradient-to-l from-midnight to-navy border-white/10"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
      >
        <button
          onClick={closeModal}
          className="absolute top-3 right-3 p-2 rounded-full bg-red-600/80 hover:bg-red-600 text-white cursor-pointer z-10 transition-colors"
          aria-label="Close modal"
        >
          <img src="/assets/close.svg" className="w-5 h-5" alt="Close" />
        </button>

        <div className="p-4 sm:p-6">
          <img
            src={image}
            alt={title}
            className="w-full max-h-64 sm:max-h-80 object-cover rounded-xl mb-4 border border-white/10"
          />

          <h3 className="mb-2 text-xl sm:text-2xl font-bold text-amber-300">
            {title}
          </h3>

          <p className="mb-3 text-xs sm:text-sm md:text-base font-normal text-amber-100/90 leading-relaxed">
            {description}
          </p>

          {Array.isArray(subDescription) ? (
            <div className="mb-4 space-y-2">
              {subDescription.map((point, index) => (
                <div key={index} className="flex items-start gap-2 text-xs sm:text-sm text-amber-100/80 leading-relaxed">
                  <span className="text-amber-400 mt-1">●</span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="mb-4 text-xs sm:text-sm text-amber-100/80 leading-relaxed">
              {subDescription}
            </p>
          )}

          <div className="pt-2">
            <a
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-sm sm:text-base text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
              href={href}
            >
              View Project
              <img src="/assets/arrow-up.svg" className="size-4" alt="Arrow" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;