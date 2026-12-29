import React, { useState, useEffect } from "react";
import { ChevronLeft, Quote, ChevronRight, Star, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=RS+Group+Uttarakhand+Haldwani&hl=en-IN#lrd=0x39a09b63b8b74bd5:0x9ea03a6b43eafe22,1,,,,";

const REVIEWS = [
  {
    name: "Karishma Bendale",
    role: "Rudranath Ji Trek • 6 reviews · 7 photos",
    date: "6 months ago",
    initial: "K",
    color: "#3f6a75",
    quote:
      "I recently completed the Rudranath Ji Trek with RS Group Uttarakhand, and it was an amazing experience from start to finish. The trek was well organized, with proper planning, comfortable arrangements, and a strong focus on safety.",
    photos: [
      "/reviews/karishma_1.jpg",
      "/reviews/karishma_2.jpg",
      "/reviews/karishma_3.jpg",
      "/reviews/karishma_4.jpg",
    ],
  },
  {
    name: "Samriddhi Gururani",
    role: "Madhmaheshwar Trek • Google Review",
    date: "Recent",
    initial: "S",
    color: "#c05621",
    quote:
      "I went on the Madhmaheshwar trek with RS Group Uttarakhand in July, and it was genuinely one of the best experiences I've had.",
    photos: [
      "/reviews/samriddhi_1.jpg",
      "/reviews/samriddhi_2.jpg",
      "/reviews/samriddhi_3.jpg",
      "/reviews/samriddhi_4.jpg",
    ],
  },
  {
    name: "Manish Kumar",
    role: "Google Review • 4 reviews · 5 photos",
    date: "11 months ago",
    initial: "M",
    color: "#2b6cb0",
    quote:
      "It was an amazing experience with RS Group Uttarakhand, had great time in the mountains. Recently I have done my trek with them, & it was amazing.",
    photos: [
      "/reviews/manish_1.jpg",
      "/reviews/manish_2.jpg",
      "/reviews/manish_3.jpg",
      "/reviews/manish_4.jpg",
    ],
  },
  {
    name: "bhupendra singh",
    role: "Google Review • 4 reviews · 5 photos",
    date: "11 months ago",
    initial: "B",
    color: "#2f855a",
    quote:
      "Thank you Team RS Group Uttarakhand! I had an amazing experience in the mountains with RS Group Uttarakhand. The trek was well organized, the views were breathtaking, and the overall experience was unforgettable. Highly recommended for anyone who loves adventure and nature.",
    photos: [
      "/reviews/bhupendra_1.jpg",
      "/reviews/bhupendra_2.jpg",
      "/reviews/bhupendra_3.jpg",
      "/reviews/bhupendra_4.jpg",
    ],
  },
  {
    name: "Satyam the wanderer",
    role: "Local Guide • Kedarkantha Trek · 44 reviews",
    date: "2 years ago",
    initial: "S",
    color: "#6b46c1",
    quote:
      "So here I am sharing the memories of my wonderful Kedarkantha trek. I have done many treks with different companies but I felt very amazing with RS Group. I did not feel that I met them for the first time.",
    photos: [
      "/reviews/satyam_1.jpg",
      "/reviews/satyam_2.jpg",
      "/reviews/satyam_3.jpg",
    ],
  },
  {
    name: "AJAY KANOJIYA",
    role: "Google Review • 5 reviews · 4 photos",
    date: "a year ago",
    initial: "A",
    color: "#1e6fa8",
    quote:
      "Best trekking experience with the team and having the most memorable experience. Our trek leader Pankaj sir has ensured every minor facilities and safety for us. Amazing experience.",
    photos: [
      "/reviews/ajay_1.jpg",
      "/reviews/ajay_2.jpg",
      "/reviews/ajay_3.jpg",
      "/reviews/ajay_4.jpg",
    ],
  },
];

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () => {
    setIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [index, paused]);

  const current = REVIEWS[index];

  return (
    <section
      className="relative w-full bg-[#efe5d5] py-20 md:py-24 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#f25b23]/10 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center z-10 relative">
        <div className="mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-semibold text-[#2b241d] tracking-tight"
          >
            What Our <span className="text-[#f25b23]">Adventurers</span> Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#2b241d]/85 mt-3 max-w-xl mx-auto font-medium"
          >
            Real Google reviews & memories from trekkers who’ve explored
            Uttarakhand with us.
          </motion.p>

          {/* Verified Google Rating Badge */}
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2.5 bg-white px-4 py-2 rounded-full border border-[#2b241d]/12 shadow-sm hover:border-[#f25b23]/50 hover:shadow-md transition-all"
          >
            <span className="font-bold text-sm text-[#2b241d]">5.0</span>
            <span className="flex items-center gap-0.5 text-[#f59e0b]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </span>
            <span className="text-xs font-semibold text-[#6f6357]">
              32 Google Reviews
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-[#f25b23]" />
          </a>
        </div>

        <div className="relative flex flex-col items-center justify-center min-h-[380px]">
          {/* Navigation Arrows */}
          <button
            onClick={prev}
            aria-label="Previous review"
            className="absolute left-0 sm:left-4 z-30 bg-white/90 hover:bg-white border border-[#2b241d]/12 text-[#2b241d] rounded-full p-2 sm:p-3 shadow-md transition-all duration-200 hover:scale-110 active:scale-95"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            onClick={next}
            aria-label="Next review"
            className="absolute right-0 sm:right-4 z-30 bg-white/90 hover:bg-white border border-[#2b241d]/12 text-[#2b241d] rounded-full p-2 sm:p-3 shadow-md transition-all duration-200 hover:scale-110 active:scale-95"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Testimonial Card */}
          <div className="relative w-full max-w-3xl px-8 sm:px-16 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.96, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.96, x: -20 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="bg-white rounded-3xl border border-[#2b241d]/12 p-6 sm:p-9 text-[#2b241d] w-full shadow-lg flex flex-col items-center justify-center"
              >
                <div className="flex items-center justify-between w-full mb-4 gap-2">
                  <div className="flex items-center gap-0.5 text-[#f59e0b]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#6f6357] bg-[#efe5d5]/70 px-2.5 py-1 rounded-full whitespace-nowrap">
                    Google · {current.date}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-[#f25b23] mb-3 opacity-85" />

                <p className="text-sm sm:text-base md:text-lg italic mb-6 leading-relaxed font-semibold text-[#2b241d]/90 text-center max-w-2xl">
                  “{current.quote}”
                </p>

                {current.photos?.length > 0 && (
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
                    {current.photos.map((photo, pIdx) => (
                      <img
                        key={photo}
                        src={photo}
                        alt={`${current.name} trek photo ${pIdx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-[#2b241d]/12 shadow-sm hover:scale-105 transition-transform duration-200"
                      />
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-3.5">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-white font-display font-bold text-lg shadow-md border-2 border-[#f25b23]/40 shrink-0"
                    style={{ backgroundColor: current.color }}
                  >
                    {current.initial}
                  </div>
                  <div className="text-left">
                    <h4 className="text-base font-display font-bold text-[#2b241d] tracking-wide leading-tight">
                      {current.name}
                    </h4>
                    <p className="text-xs text-[#6f6357] font-semibold mt-0.5">
                      {current.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bullet dots indicator */}
        <div className="flex justify-center gap-2 mt-7">
          {REVIEWS.map((_, s) => (
            <button
              key={s}
              onClick={() => setIndex(s)}
              aria-label={`View review ${s + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                s === index
                  ? "w-6 bg-[#f25b23]"
                  : "w-1.5 bg-[#2b241d]/20 hover:bg-[#2b241d]/40"
              }`}
            />
          ))}
        </div>

        <div className="mt-6">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f25b23] hover:text-[#2b241d] transition-colors"
          >
            Read all 32 reviews on Google
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
