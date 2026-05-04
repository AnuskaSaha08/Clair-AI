// Prefooter component

export default function Prefooter() {
  return (
    <section className="reveal max-w-7xl mx-auto px-8 py-32 border-t border-slate-200" id="prefooter">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative rounded-2xl overflow-hidden shadow-premium h-[400px] group stagger-item">
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3ZjXgrXjTm0ksxS8ts9eBZXaIODpNhbVLx1t0tI1wlDb9LPZdDRhv44byOv4peDjB1DxAde0jP6gK9xjY_Y8LIMSzBML88Xx8-VMWVjQBxHd8pDneejylxtOuclc6glMj6gUIlhTcHfNW6e4CbN4dM-Aqazkz6AYIpxst6Iv1A6_4vMLoKKrhYd3-RGkPm02Ic6twVG1LRA04XiAID3cBuPxZ6wuERtnPr8dUO9ZT4C_-KzpRtHAz1mYRyoRnzChLZhYNIunJjw"
            alt="Verification Dashboard"
          />
          <div className="absolute inset-0 bg-primary/20 backdrop-grayscale-[0.5] group-hover:backdrop-grayscale-0 transition-all duration-700"></div>
          <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur p-6 rounded-lg max-w-xs shadow-xl translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            <span className="material-symbols-outlined text-secondary text-[32px] mb-2">format_quote</span>
            <p className="text-body-md text-primary font-semibold italic">
              "Clair has transformed how we verify fast-moving news cycles without sacrificing accuracy."
            </p>
          </div>
        </div>
        <div className="space-y-stack-md stagger-item" style={{ transitionDelay: "200ms" }}>
          <h2 className="font-display text-[40px] text-primary leading-tight">Calm. Analytical. Trustworthy.</h2>
          <p className="text-body-lg text-on-surface-variant">
            In an era of information overload, Clair serves as a dedicated cognitive layer for journalists, researchers,
            and students. We don't just tell you what's true; we give you the tools to understand the truth yourself.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-8">
            <div className="group cursor-default">
              <p className="font-display text-[32px] text-primary group-hover:text-secondary transition-colors duration-300">
                99.8%
              </p>
              <p className="text-caption text-secondary font-bold uppercase tracking-widest">Metadata Accuracy</p>
            </div>
            <div className="group cursor-default">
              <p className="font-display text-[32px] text-primary group-hover:text-secondary transition-colors duration-300">
                40ms
              </p>
              <p className="text-caption text-secondary font-bold uppercase tracking-widest">Verification Latency</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
