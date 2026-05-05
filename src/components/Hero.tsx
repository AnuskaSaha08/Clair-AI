import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [deepScanActive, setDeepScanActive] = useState(true);

  useEffect(() => {
    // Parallax & Fade
    const handleScroll = () => {
      const scroll = window.scrollY;
      if (scroll < 600 && parallaxRef.current && heroRef.current) {
        const progress = Math.min(scroll / 600, 1);
        const scale = 1 - progress * 0.02;
        const opacity = 1 - progress * 0.05;
        heroRef.current.style.transform = `scale(${scale})`;
        heroRef.current.style.opacity = opacity.toString();
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 3D Card Interaction
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xRotation = -((y - rect.height / 2) / rect.height) * 4;
    const yRotation = ((x - rect.width / 2) / rect.width) * 4;

    cardRef.current.style.transform = `rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;

    const shadowX = -yRotation * 2;
    const shadowY = xRotation * 2;
    cardRef.current.style.boxShadow = `${shadowX}px ${shadowY + 20}px 50px -12px rgba(58, 72, 88, 0.25)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `rotateX(0deg) rotateY(0deg)`;
    cardRef.current.style.boxShadow = "";
  };

  const evidenceText = "Evidence.";

  return (
    <section
      ref={heroRef}
      className="reveal max-w-7xl mx-auto px-8 py-32 lg:py-48 grid lg:grid-cols-12 gap-16 items-center"
      id="hero"
    >
      <div ref={parallaxRef} className="lg:col-span-5 space-y-10" id="hero-parallax-container">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/30 border border-secondary/20 text-secondary font-label-md stagger-item"
          style={{ transitionDelay: "100ms" }}
        >
          <span className="material-symbols-outlined text-[18px]">verified</span>
          <span>High-Signal Processing</span>
        </div>
        <h1
          className="font-display text-6xl md:text-8xl font-black text-primary max-w-2xl stagger-item leading-[0.95]"
          style={{ transitionDelay: "200ms" }}
        >
          Analyze news.<br />
          <span style={{ color: "#800020" }} className="block">understand</span>
          <span className="animate-word underline-slide inline-block mb-1" id="evidence-word">
            {evidenceText.split("").map((char, i) => (
              <span key={i} style={{ transitionDelay: `${i * 40 + 600}ms` }}>
                {char}
              </span>
            ))}
          </span>
        </h1>
        <p
          className="font-body-lg text-body-lg text-on-surface-variant max-w-sm stagger-item"
          style={{ transitionDelay: "300ms" }}
        >
          Evidence-based evaluation and thoughtful verification designed for the high-information age.
        </p>
      </div>

      <div
        className="lg:col-span-7 hero-card-container stagger-item"
        style={{ transitionDelay: "500ms" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={cardRef}
          className="hero-card relative bg-white p-8 rounded-xl border border-slate-100 shadow-premium group overflow-hidden"
          id="interactive-card"
          style={{ transform: "rotateX(0deg) rotateY(0deg)" }}
        >
          {/* Card Background Visuals */}
          <div className="card-visual-bg">
            <div className="grid-pattern"></div>
            <div className="scan-line"></div>
            <div className="waveform"></div>
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-4">
                <button className="text-primary border-b-2 border-primary pb-1 font-label-md">Paste Text</button>
                <button className="text-slate-400 font-label-md hover:text-primary transition-colors">
                  URL Source
                </button>
              </div>
              <div className="flex items-center gap-2 bg-surface-container-low p-1 rounded-lg w-32 justify-between">
                <span className="text-caption px-2 text-primary font-bold">
                  {deepScanActive ? "Deep Scan" : "Flash Scan"}
                </span>
                <div
                  className="w-10 h-5 rounded-full relative cursor-pointer toggle-bg transition-colors"
                  style={{ backgroundColor: deepScanActive ? "#006a63" : "#74777c" }}
                  onClick={() => setDeepScanActive(!deepScanActive)}
                >
                  <div
                    className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full toggle-knob transition-transform"
                    style={{ transform: deepScanActive ? "translateX(0)" : "translateX(-20px)" }}
                  ></div>
                </div>
              </div>
            </div>
            <textarea
              className="w-full h-48 p-6 rounded-lg bg-[#F3E8C9]/30 border-transparent focus:ring-0 focus:border-transparent font-body-md text-primary resize-none placeholder:text-slate-400 transition-all"
              placeholder="Paste article text or URL here to begin your multi-layered verification analysis..."
            ></textarea>
            <div className="mt-6 flex flex-col md:flex-row gap-4 items-center justify-between">
              <button className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 rounded-lg text-primary font-label-md hover:bg-slate-50 transition-all">
                <span className="material-symbols-outlined">image</span>
                Upload Image
              </button>
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full md:grow bg-primary text-white px-10 py-3 rounded-lg font-label-md shadow-premium flex items-center justify-center gap-2 hover:bg-[#0f1d2b] transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">psychology</span>
                Analyze Evidence
              </motion.button>
            </div>
            <div className="mt-8 intelligence-block p-4 rounded-r-lg transition-all hover:bg-secondary/5">
              <p className="text-caption text-secondary font-bold uppercase tracking-widest mb-1">Live Insight</p>
              <p className="text-body-md text-primary/80 italic">
                "Detected 3 potential logical fallacies in the current paragraph structure. Ready for deep cross-referencing."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
