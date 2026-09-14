import { myProjects } from "../constants";
import Project from "../components/Project";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState } from "react";

const Projects = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 10, stiffness: 50 });
  const springY = useSpring(y, { damping: 10, stiffness: 50 });

  const handleMouseMove = (e) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };

  const [preview, setPreview] = useState(null);

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative c-space section-spacing"
      style={{
        backgroundImage: "url(/assets/projects/StarsImg.png)",
        backgroundSize: "cover",
      }}
    >
      <motion.h2
        className="text-heading"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.5 }}
      >
        My Projects
      </motion.h2>

      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent my-8 sm:my-12 h-[1px] w-full" />

      <div className="divide-y divide-neutral-800/60">
        {myProjects.map((project) => (
          <Project key={project.id} {...project} setPreview={setPreview} />
        ))}
      </div>

      {preview && (
        <motion.img
          className="fixed top-0 left-0 z-50 object-cover h-56 rounded-lg pointer-events-none w-80 hidden lg:block shadow-2xl border border-white/20"
          style={{ x: springX, y: springY }}
          src={preview}
          alt="Project Preview"
        />
      )}
    </section>
  );
};

export default Projects;