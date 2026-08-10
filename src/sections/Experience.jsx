import { motion } from "framer-motion";
import { experiences } from "../constants";
import ExperienceCard from "../components/ExperienceCard";

const Experience = () => {
  return (
    <section>
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-4xl md:text-6xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-blue-700 mb-16 md:mb-24"
      >
        Experience
      </motion.h2>

      <div className="relative max-w-6xl mx-auto px-4 md:px-0">

        <div
          className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 w-[3px] h-full bg-white/10"
        />

        <div className="space-y-8 md:space-y-32">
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
                  x: index % 2 === 0 ? -100 : 100,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="w-full md:w-[44%]"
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