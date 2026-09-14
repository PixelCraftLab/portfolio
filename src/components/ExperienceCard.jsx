import { motion } from "framer-motion";
import { useState } from "react";

const ExperienceCard = ({ experience }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative z-10 rounded-2xl sm:rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-5 sm:p-6 md:p-8 shadow-xl transition-all duration-300"
    >
      <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
        {experience.company}
      </h3>

      <p className="text-lg sm:text-xl font-semibold text-blue-400 mt-1 sm:mt-2">
        {experience.role}
      </p>

      <div className="flex flex-wrap gap-2 sm:gap-4 mt-2 sm:mt-3 text-xs sm:text-sm text-neutral-400">
        <span>{experience.duration}</span>
        <span>•</span>
        <span>{experience.location}</span>
      </div>

      <div
        className={`mt-4 sm:mt-6 space-y-2 sm:space-y-3 ${
          expanded ? "" : "max-h-28 overflow-hidden"
        }`}
      >
        {experience.description.map((item, index) => (
          <div
            key={index}
            className="text-neutral-300 text-xs sm:text-sm md:text-base flex items-start gap-2 sm:gap-3"
          >
            <span className="text-blue-400 mt-0.5">●</span>
            <span>{item}</span>
          </div>
        ))}
      </div>

      {experience.description.length > 2 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-3 text-blue-400 hover:text-blue-300 text-xs sm:text-sm font-medium cursor-pointer"
        >
          {expanded ? "Read Less ↑" : "Read More ↓"}
        </button>
      )}

      <div className="flex flex-wrap gap-2 sm:gap-3 mt-6 sm:mt-8">
        {experience.technologies.map((tech, index) => (
          <span
            key={index}
            className="px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs sm:text-sm font-medium"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default ExperienceCard;