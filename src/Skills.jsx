import { motion } from "framer-motion";
import { CodeXml, Network, BrainCircuit, Database } from "lucide-react";
import StickyTitle from "./components/StickyTitle";
import { skills } from "./profile";
import reactLogo from "../assets/react-logo.png";
import tailwindLogo from "../assets/tailwindcss-logo.png";
import mySqlLogo from "../assets/mysql-logo.png";
import nextLogo from "../assets/next-js.png";
import mongoLogo from "../assets/mongodb-logo.png";
import cLogo from "../assets/C.svg";

const logos = { React: reactLogo, "Tailwind CSS": tailwindLogo, MySQL: mySqlLogo, "Next.js": nextLogo, MongoDB: mongoLogo, C: cLogo };
const categories = skills.map(([, title,, list], idx) => ({
  title, skills: list.split(", "),
  gridClass: [0,2].includes(idx) ? "md:col-span-5" : "md:col-span-7",
  skillsGridClass: "grid-cols-2",
  Icon: [CodeXml, Network, BrainCircuit, Database][idx]
}));

export default function Skills() {
  return (
    <section
      id="skills"
      className="flex flex-col justify-center items-center py-20 px-5 text-center relative"
    >
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse duration-[8s]" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse duration-[10s]" />

      <StickyTitle className="text-muted-text font-bebas tracking-tighter mb-14 text-[clamp(3.8rem,9.5vw,7.5rem)] leading-none uppercase">
        Skills & Expertise
      </StickyTitle>

      <div className="w-full max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 text-left px-4 mt-16">
        {categories.map((category, idx) => {
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                type: "spring",
                stiffness: 50,
                damping: 20,
                delay: idx * 0.1,
              }}
              className={`flex flex-col bg-input-bg/50 border border-primary/10 rounded-2xl p-4 md:p-6 backdrop-blur-md shadow-md transition-all duration-500 hover:border-primary/20 relative overflow-hidden group/card ${category.gridClass}`}
            >
              {/* Category Header */}
              <div className="flex flex-col gap-1 border-b border-primary/10 pb-4 mb-6">
                <div className="flex gap-3 items-center">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  <h3 className="text-primary font-syne font-bold text-xl md:text-2xl mt-1 tracking-tight">
                    {category.title}
                  </h3>
                </div>
              </div>

              {/* Skills Grid */}
              <div
                className={`grid gap-2 w-full ${category.skillsGridClass}`}
              >
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="group/skill flex items-center gap-3 bg-bg/50 dark:bg-input-bg/40 border border-primary/10 dark:border-primary/5 rounded-xl px-4 py-2.5 sm:py-3 shadow-xs select-none w-full"
                    data-hover-text={skill}
                  >
                    <div className="w-5 h-5 flex items-center justify-center relative flex-shrink-0">
                      {logos[skill] ? <img src={logos[skill]} alt="" className="w-5 h-5 object-contain" /> : <category.Icon size={18} className="text-primary" />}
                    </div>
                    <span className="text-primary font-space font-medium text-sm break-words min-w-0">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
