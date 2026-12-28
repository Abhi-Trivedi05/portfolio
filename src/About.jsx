import { motion } from "framer-motion";
const useInView = () => true;
import { useRef, useState, useEffect } from "react";
import StickyTitle from "./components/StickyTitle";

// Count Up Animation Component
function Counter({ value, suffix = "", duration = 1.8 }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    const start = countRef.current;
    const end = parseInt(value, 10);
    if (start === end) return;

    const totalMilliseconds = duration * 1000;
    const startTime = performance.now();

    let animationFrameId;

    const updateCount = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      if (elapsedTime >= totalMilliseconds) {
        countRef.current = end;
        setCount(end);
        return;
      }

      const progress = elapsedTime / totalMilliseconds;
      const easeProgress = progress * (2 - progress); // Ease out quad
      const currentCount = Math.floor(easeProgress * (end - start) + start);

      countRef.current = currentCount;
      setCount(currentCount);
      animationFrameId = requestAnimationFrame(updateCount);
    };

    animationFrameId = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {


  const contentRef = useRef(null);
  const isContentInView = useInView(contentRef, { once: true, amount: 0.15 });

  const stats = [
    {value: 500, suffix: "+", label: "Gymkhana users", hoverText: "IIIT Vadodara’s student portal"},
    {value: 200, suffix: "+", label: "Students mentored", hoverText: "Physics, digital logic and circuits"},
    {value: 170, label: "Writers in dataset", hoverText: "Over 3,400 signature samples"},
    {value: 98, suffix: "%", label: "Verification accuracy", hoverText: "Signature forgery detection"}
  ];
  return (
    <section
      id="about"
      className="flex flex-col justify-center items-center py-24 px-5 text-center relative bg-bg"
    >
      <StickyTitle className="text-muted-text font-bebas tracking-tighter mb-14 text-[clamp(3.8rem,9.5vw,7.5rem)] leading-none uppercase">
        About Me
      </StickyTitle>

      <div
        ref={contentRef}
        className="w-full max-w-[1100px] grid grid-cols-1 md:grid-cols-12 gap-10 items-stretch text-left px-4 mt-16"
      >
        {/* Left Column: Portrait */}
        <motion.div
          className="md:col-span-5 flex justify-center items-center w-full"
          initial={{ opacity: 0, x: -50 }}
          animate={isContentInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
        >
          <div
            className="w-full max-w-[400px] bg-input-bg/50 backdrop-blur-md border border-primary/10 rounded-2xl group shadow-md select-none overflow-hidden flex justify-center items-center ascii-card"
            data-hover-text="Abhi Trivedi"
          >
            <img src="/abhi-trivedi.jpg" alt="Abhi Trivedi" width="1122" height="1402" loading="lazy" decoding="async" className="block w-full h-auto motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-[1.025]" />
          </div>
        </motion.div>

        {/* Right Column: Bio & Counter Stats */}
        <motion.div
          className="md:col-span-7 flex flex-col justify-start md:justify-between gap-6 md:gap-0 w-full py-1 md:h-full"
          initial={{ opacity: 0, x: 50 }}
          animate={isContentInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ type: "spring", stiffness: 50, damping: 20, delay: 0.1 }}
        >
          {/* Bio paragraph */}
          <div className="flex flex-col gap-4">
            <p className="font-space text-lg text-primary font-semibold">
              Abhi Trivedi · Computer Science at IIIT Vadodara
            </p>
            <p className="font-space text-[0.95rem] leading-[1.7] text-muted-text">
              I build software for people who need to get things done, from registering for a campus event to finding a room on a map. At Room as Home, I worked across the interface and backend to make property discovery easier.
            </p>
            <p className="font-space text-[0.95rem] leading-[1.7] text-muted-text">
              My research asks how much we can trust an image. I’ve worked on detecting forged signatures, spotting edits in scanned documents and checking whether AI captions describe what’s actually there.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 w-full mt-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-input-bg/50 backdrop-blur-md border border-primary/10 border-l-4 border-l-neutral-500 rounded-2xl p-4 shadow-md hover:border-l-accent transition-all duration-300 about-card"
                data-hover-text={stat.hoverText}
              >
                <div className="text-primary text-3xl font-bold font-syne mb-1.5">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-muted-text text-[0.7rem] sm:text-[0.75rem] uppercase tracking-wider font-space font-medium leading-none">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
