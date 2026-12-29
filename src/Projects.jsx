import { cases } from "./cases";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import StickyTitle from "./components/StickyTitle";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, EffectCoverflow, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { projects } from "./profile";
import { House, SquareTerminal, Signature, GraduationCap, Cpu, Workflow, ScanEye, ArrowUpRight } from "lucide-react";

const covers = [
  [House, "#a8482b"],
  [SquareTerminal, "#22504b"], [Signature, "#503763"], [GraduationCap, "#284872"],
  [Cpu, "#7b462c"], [Workflow, "#314360"], [ScanEye, "#71364c"]
];

function ProjectCard({ project, index }) {
  const [role, title, stack, description, link] = project;
  const [Icon, color] = covers[index];
  return (
    <article
      className="group/proj relative flex flex-col w-full h-full bg-input-bg border border-primary/10 rounded-2xl p-3.5 md:p-4 text-left shadow-md project-card-3d no-underline"
      >
      <div className="relative grid place-items-center overflow-hidden rounded-xl h-28 md:h-32 shrink-0 text-white"
        style={{background: `radial-gradient(ellipse at 50% 100%, ${color}, #11141b)`}}>
        <div className="absolute inset-0 opacity-20" style={{backgroundImage:"radial-gradient(#fff 1px, transparent 1px)",backgroundSize:"16px 16px"}} />
        <Icon size={68} strokeWidth={1.25} className="relative transition-transform group-hover/proj:scale-110"/>
        <span className="absolute left-3 bottom-2 font-space text-xs">{role}</span>

      </div>
      <h3 className="mt-4 text-lg font-syne font-bold shimmer-text leading-snug">{title}</h3>
      <p className="mt-2 font-space text-xs text-primary">{stack}</p>
      <p className="mt-3 text-[0.82rem] leading-relaxed text-muted-text">{description}</p>
      <div className="flex items-center justify-between mt-auto pt-3 font-space text-sm">
        <a aria-label={`Case study for ${title}`} href={cases[index].href} className="text-primary font-bold after:absolute after:inset-0" data-hover-text="Read case study">Case study →</a>
        {link && <a href={link} target="_blank" rel="noreferrer" className="relative flex gap-1 items-center text-primary hover:underline">{link.includes("github.com") ? "GitHub" : "Live demo"}<ArrowUpRight size={15}/></a>}
      </div>
    </article>
  );
}

export default function Projects() {
  const containerRef = useRef(null);
  const isContainerInView = useInView(containerRef, {
    once: true,
    amount: 0.15,
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section
      id="projects"
      className="flex flex-col justify-center items-center py-30 px-5 relative text-center"
    >
      <StickyTitle className="text-muted-text font-bebas tracking-tighter mb-14 text-[clamp(3.8rem,9.5vw,7.5rem)] leading-none uppercase">
        Featured Projects
      </StickyTitle>

      <motion.div
        ref={containerRef}
        className="w-full mt-12 relative overflow-visible md:overflow-hidden before:hidden md:before:block before:content-[''] before:absolute before:top-0 before:left-0 before:w-[10%] before:h-full before:z-2 before:pointer-events-none before:bg-linear-to-r before:from-bg before:to-transparent after:hidden md:after:block after:content-[''] after:absolute after:top-0 after:right-0 after:w-[10%] after:h-full after:z-2 after:pointer-events-none after:bg-linear-to-l after:from-bg after:to-transparent"
        initial={{ opacity: 0, y: 50 }}
        animate={
          isContainerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
        }
        transition={{ type: "spring", stiffness: 50, damping: 20, delay: 0.15 }}
      >
        {/* DESKTOP SWIPER COVERFLOW CAROUSEL */}
        {!isMobile && (
          <div className="w-full max-w-5xl mx-auto px-5 opacity-100 transform-none h-auto overflow-visible">
            <Swiper
              effect="coverflow"
              grabCursor={true}
              slidesPerView="auto"
              centeredSlides={true}
              loop={true}
              coverflowEffect={{
                rotate: 40,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: false,
              }}
              pagination={{
                clickable: true,
              }}
              className="Carousal_003"
              modules={[EffectCoverflow, Pagination]}
            >
              {projects.map((p, i) => (
                <SwiperSlide
                  key={i}
                  className="flex justify-center rounded-2xl overflow-hidden"
                >
                  <ProjectCard project={p} index={i} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}

        {/* MOBILE SWIPER CARDS CAROUSEL */}
        {isMobile && (
          <div className="block opacity-100 transform-none h-auto overflow-visible w-full max-w-lg px-5 mx-auto">
            <Swiper
              effect="cards"
              grabCursor={true}
              rewind={true}
              pagination={{
                clickable: true,
              }}
              className="Carousal_002"
              modules={[EffectCards, Pagination]}
            >
              {projects.map((p, i) => (
                <SwiperSlide
                  key={i}
                  className="flex justify-center rounded-2xl overflow-hidden"
                >
                  <ProjectCard project={p} index={i} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </motion.div>
    </section>
  );
}
