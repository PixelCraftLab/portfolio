import { motion } from "framer-motion";
import { experiences } from "../constants";
import ExperienceCard from "../components/ExperienceCard";

const Experience = () => {
  return (
    <section className="w-full py-8 md:py-16">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-blue-700 mb-10 md:mb-20 px-4"
      >
        Experience
      </motion.h2>

      <div className="relative max-w-6xl mx-auto c-space md:px-4">
        <div
          className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 w-[3px] h-full bg-white/10"
        />

        <div className="space-y-8 md:space-y-24">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className={`relative flex items-center ${
                index % 2 === 0
                  ? "md:justify-start"
                  : "md:justify-end"
              }`}
            >
              <div
                className="hidden md:block absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-blue-500 shadow-[0_0_30px_#3b82f6]"
              />

              <motion.div
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="w-full md:w-[45%]"
              >
                <ExperienceCard experience={exp} />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;