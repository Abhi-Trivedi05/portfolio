import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Award } from "lucide-react";
import StylishCarousel from "./components/ui/StylishCarousel";
import StickyTitle from "./components/StickyTitle";
import { credentials, highlights } from "./profile";

const certificates = credentials.map(cert => ({
  ...cert, alt: cert.issuer + " — " + cert.title, dataAttrs: { "data-hover-text": cert.title }
}));
export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCert = certificates[activeIndex];
  return (
    <section
      id="certifications"
      className="flex flex-col justify-center items-center py-24 px-5 text-center relative"
      ref={ref}
    >
      {/* Title */}
      <StickyTitle
        className="text-muted-text font-bebas tracking-tighter mb-16 text-[clamp(3.8rem,9.5vw,7.5rem)] leading-none uppercase"
        blurHeight="h-32"
        negativeMargin="-mb-48"
      >
        Certifications
      </StickyTitle>

      {/* Carousel */}
      <motion.div
        className="w-full flex flex-col items-center mt-32"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        <StylishCarousel
          items={certificates}
          slideSize="clamp(260px, 70vmin, 480px)"
          aspectRatio="4 / 3"
          rotationDegrees={28}
          inactiveScale={0.62}
          yOffsetPercent={48}
          springBounce={0.15}
          springDuration={0.8}
          showArrows={true}
          showDots={true}
          clickToNavigate={true}
          borderRadius="1rem"
          onIndexChange={setActiveIndex}
          onActiveClick={(i) => window.open(certificates[i].src, "_blank", "noopener,noreferrer")}
          className="w-full"
        />
      </motion.div>

      {/* Active cert info panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          className="mt-8 flex flex-col items-center gap-2.5 max-w-lg w-full px-2"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {/* Issuer + Date row */}
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[0.65rem] uppercase tracking-wider font-space font-semibold px-2.5 py-1 rounded-full border border-primary/15 bg-primary/5 text-muted-text select-none [&_svg]:[filter:none!important] [&_img]:[filter:none!important] [&_svg]:grayscale-0 [&_img]:grayscale-0">

              {activeCert.issuer}
            </span>
            <span className="text-muted-text font-space text-[0.65rem]">{activeCert.date || ""}</span>
          </div>

          {/* Title */}
          <h3 className="font-syne font-bold text-[clamp(0.9rem,3vw,1.1rem)] text-primary flex items-center gap-2 leading-snug text-center">
            <Award size={14} className="text-primary shrink-0" />
            {activeCert.title}
          </h3>
          <p className="font-inter text-sm leading-relaxed text-muted-text">{activeCert.detail}</p>
          <div className="flex flex-wrap justify-center gap-4 font-space text-sm text-primary underline underline-offset-4">
            <a href={activeCert.src} target="_blank" rel="noopener noreferrer">View document ↗</a>
            {activeCert.participation && <a href={activeCert.participation} target="_blank" rel="noopener noreferrer">Participation certificate ↗</a>}
            {activeCert.verify && <a href={activeCert.verify} target="_blank" rel="noopener noreferrer">Verify with NVIDIA ↗</a>}
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="mt-12 max-w-4xl grid md:grid-cols-2 gap-6 text-left">
        {highlights.filter(([, , role]) => role !== "Co-author").map(([date, title, role, body]) =>
          <article key={title} className="border-t border-primary/20 pt-4">
            <p className="text-xs font-space text-muted-text">{date} · {role}</p>
            <h3 className="font-syne font-bold text-primary mt-2">{title}</h3>
            <p className="text-sm text-muted-text mt-2 leading-relaxed">{body}</p>
          </article>)}
      </div>
    </section>
  );
}
