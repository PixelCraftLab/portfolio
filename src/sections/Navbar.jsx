import { useState } from "react";
import { motion } from "motion/react";
import GooeyNav from "@/components/GooeyNav";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const items = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#about" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-[#030412]/80 backdrop-blur-lg border-b border-white/5">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-3 md:py-0">
          <a
            className="text-[20px] font-bold tracking-wider text-neutral-300 hover:text-white transition-colors"
            href="#home"
          >
            VISHAL
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex md:hidden p-2 rounded-lg hover:bg-white/10 cursor-pointer text-neutral-400 focus:outline-none"
            aria-label="Toggle Navigation"
          >
            <img
              src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
              className="w-6 h-6"
              alt="toggle menu"
            />
          </button>

          <nav className="hidden md:flex">
            <GooeyNav
              items={items}
              particleCount={19}
              particleDistances={[90, 10]}
              particleR={200}
              initialActiveIndex={0}
              animationTime={600}
              timeVariance={700}
              colors={[1, 2, 3, 1, 2, 3, 1, 4]}
            />
          </nav>
        </div>
      </div>

      {isOpen && (
        <motion.div
          className="block md:hidden border-t border-white/10 bg-[#030412]/95 backdrop-blur-2xl px-6 py-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          <nav className="flex flex-col gap-2">
            {items.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-neutral-300 hover:text-white hover:bg-white/10 py-3 px-4 rounded-xl text-base font-medium transition-colors text-left"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </motion.div>
      )}
    </header>
  );
}

export default Navbar;