import { motion } from "framer-motion";
import { experiences } from "../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative mt-24 c-space overflow-hidden"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-6xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-blue-700 mb-24"
      >
        Experience
      </motion.h2>

      <div className="relative max-w-6xl mx-auto">


        <div
          className=" absolute left-1/2 top-0 -translate-x-1/2 w-[3px] h-full bg-white/10"
        />


        <div className="space-y-32">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className={`relative flex items-center ${
                index % 2 === 0
                  ? "justify-start"
                  : "justify-end"
              }`}
            >

              <div
                className=" absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-blue-500 shadow-[0_0_30px_#3b82f6]"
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
                className=" w-[44%] rounded-3xl border border-white/10 bg-white/5  backdrop-blur-xl p-8"
              >
                <h3 className="text-3xl font-bold text-white">
                  {exp.company}
                </h3>

                <p className="text-blue-400 mt-2">
                  {exp.role}
                </p>

                <p className="text-neutral-400 mt-2">
                  {exp.duration}
                </p>

                <ul className="mt-6 space-y-2">
                  {exp.description.map((item, i) => (
                    <li
                      key={i}
                      className="text-neutral-300"
                    >
                      • {item}
                    </li>
                  ))}
                </ul>
                {/* <ul className="mt-6 space-y-2">
                  {exp.technologies.map((item, i) => (
                    <li
                      key={i}
                      className="text-neutral-300"
                    >
                      • {item}
                    </li>
                  ))}
                </ul> */}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;