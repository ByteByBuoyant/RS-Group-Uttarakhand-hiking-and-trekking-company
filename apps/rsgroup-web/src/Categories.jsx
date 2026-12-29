import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Paperclip, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const prompts = [
  "Ready to explore peace in the mountains…",
  "A scenic winter summit at Kedarkantha…",
  "Climbing high-altitude trails to Brahmatal…",
  "Uncovering summer & winter trails in Niti Valley…"
];

function Categories() {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState("");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 768;
    }
    return false;
  });
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const shouldReduceMotion = prefersReduced || isMobile;

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedText(prompts[0]);
      return;
    }

    let timer;
    const fullText = prompts[currentIdx];

    if (isDeleting) {
      // Deleting character backspaces: 22ms
      timer = setTimeout(() => {
        setTypedText((prev) => prev.substring(0, prev.length - 1));
      }, 22);

      if (typedText === "") {
        setIsDeleting(false);
        setCurrentIdx((prev) => (prev + 1) % prompts.length);
        // Pause between phrases: 300ms
        clearTimeout(timer);
        timer = setTimeout(() => {}, 300);
      }
    } else {
      // Typing entry: 42ms + jitter
      timer = setTimeout(() => {
        setTypedText(fullText.substring(0, typedText.length + 1));
      }, 42 + Math.random() * 20);

      if (typedText === fullText) {
        // Hold full text: 1900ms
        clearTimeout(timer);
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1900);
      }
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentIdx, shouldReduceMotion]);

  const HeadingTag = shouldReduceMotion ? "h1" : motion.h1;
  const ParagraphTag = shouldReduceMotion ? "p" : motion.p;
  const DivTag = shouldReduceMotion ? "div" : motion.div;
  const ImgTag = shouldReduceMotion ? "img" : motion.img;

  return (
    <div className="relative w-full min-h-[64dvh] md:min-h-[72dvh] flex flex-col justify-center items-center text-center bg-[#f4ede1] overflow-hidden px-4 sm:px-6 pt-28 sm:pt-32 md:pt-36 pb-28 sm:pb-36 md:pb-44 select-none">
      {/* Ambient glow washes */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[80%] h-[60%] bg-gradient-to-b from-[#f25b23]/10 to-transparent rounded-full blur-3xl pointer-events-none z-10" />
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-gradient-to-b from-[#f25b23]/5 to-transparent rounded-full blur-3xl pointer-events-none z-10" />

      {/* Pinned Bottom Adventure Landscape */}
      <div className="absolute bottom-0 left-0 right-0 h-[44vh] sm:h-[48vh] pointer-events-none overflow-hidden select-none z-0">
        <ImgTag
          src="/rove.webp"
          alt="Adventure Landscape"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-[center_42%] origin-[center_68%]"
          {...(!shouldReduceMotion && {
            initial: { scale: 1 },
            animate: { scale: 1.05 },
            transition: {
              duration: 22,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "reverse",
            }
          })}
        />
        {/* Melt dissolve overlay gradient from top to bottom (exactly like ROVE) */}
        <div 
          className="absolute inset-0 z-10" 
          style={{
            background: "linear-gradient(to bottom, #f4ede1 0%, rgba(244, 237, 225, 0.88) 16%, rgba(244, 237, 225, 0.38) 36%, rgba(244, 237, 225, 0) 60%, rgba(244, 237, 225, 0.12) 100%)"
          }}
        />
      </div>

      {/* Centered Content Container */}
      <div className="relative z-20 flex flex-col items-center w-full max-w-4xl min-w-0">
        {/* Headline */}
        <HeadingTag
          style={{ textWrap: "balance" }}
          className="font-display font-semibold text-[32px] sm:text-6xl md:text-7xl lg:text-[92px] text-[#2b241d] tracking-tight leading-[1.12] sm:leading-[1.0] mb-4 sm:mb-6 w-full px-1 sm:px-2"
          {...(!shouldReduceMotion && {
            initial: { opacity: 0, y: 26, filter: "blur(12px)" },
            animate: { opacity: 1, y: 0, filter: "blur(0)" },
            transition: { delay: 0.1, duration: 0.95, ease: [0.2, 0.7, 0.2, 1] }
          })}
        >
          Where should we<br />take <span className="text-[#f25b23]">you?</span>
        </HeadingTag>

        {/* Description Subline */}
        <ParagraphTag
          style={{ textWrap: "balance" }}
          className="w-full max-w-2xl text-sm sm:text-lg md:text-xl text-[#2b241d] leading-relaxed font-semibold px-2 sm:px-0"
          {...(!shouldReduceMotion && {
            initial: { opacity: 0, y: 15 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.25, duration: 0.8 }
          })}
        >
          Tell us where you're headed and what you love — get a trip built just for you.
        </ParagraphTag>
      </div>
    </div>
  );
}

export default Categories;
