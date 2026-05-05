

export default function Pipeline() {
  return (
    <section className="reveal max-w-7xl mx-auto px-6 md:px-12 py-40 space-y-20" id="pipeline">
      <div className="text-center space-y-6">
        <span className="inline-block px-3 py-1 bg-[#0f766e]/10 text-[#0f766e] text-caption uppercase rounded-full">
          Methodology
        </span>
        <h2 className="font-display text-h1 text-[#051321]">How Clair Analyzes a Story</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16 relative">
        {/* Connecting Line */}
        <div className="hidden md:block absolute top-12 left-12 right-12 h-0.5 border-t-2 border-dashed border-[#0f766e]/20 z-0"></div>
        
        {/* Step 1 */}
        <div
          className="stagger-item relative z-10 flex flex-col items-center text-center space-y-8 group p-4 rounded-xl transition-all hover:translate-y-[-4px]"
          style={{ transitionDelay: "100ms" }}
        >
          <div className="w-24 h-24 rounded-full bg-white shadow-sm border border-[#051321]/5 flex items-center justify-center text-[#0f766e] group-hover:shadow-md transition-all duration-300 relative bg-white">
            <span className="material-symbols-outlined text-4xl">description</span>
          </div>
          <div className="space-y-4">
            <h3 className="font-display text-h3 text-[#051321]">Text Pattern Analysis</h3>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              Clair evaluates linguistic signals and narrative structure.
            </p>
          </div>
        </div>
        {/* Step 2 */}
        <div
          className="stagger-item relative z-10 flex flex-col items-center text-center space-y-8 group p-4 rounded-xl transition-all hover:translate-y-[-4px]"
          style={{ transitionDelay: "200ms" }}
        >
          <div className="w-24 h-24 rounded-full bg-white shadow-sm border border-[#051321]/5 flex items-center justify-center text-[#0f766e] group-hover:shadow-md transition-all duration-300 relative bg-white">
            <span className="material-symbols-outlined text-4xl">hub</span>
          </div>
          <div className="space-y-4">
            <h3 className="font-display text-h3 text-[#051321]">Cross-Reference Check</h3>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              It checks whether trusted outlets report similar claims.
            </p>
          </div>
        </div>
        {/* Step 3 */}
        <div
          className="stagger-item relative z-10 flex flex-col items-center text-center space-y-8 group p-4 rounded-xl transition-all hover:translate-y-[-4px]"
          style={{ transitionDelay: "300ms" }}
        >
          <div className="w-24 h-24 rounded-full bg-white shadow-sm border border-[#051321]/5 flex items-center justify-center text-[#0f766e] group-hover:shadow-md transition-all duration-300 relative bg-white">
            <span className="material-symbols-outlined text-4xl">fingerprint</span>
          </div>
          <div className="space-y-4">
            <h3 className="font-display text-h3 text-[#051321]">Metadata Fingerprint</h3>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              Images and timestamps are examined for inconsistencies.
            </p>
          </div>
        </div>
        {/* Step 4 */}
        <div
          className="stagger-item relative z-10 flex flex-col items-center text-center space-y-8 group p-4 rounded-xl transition-all hover:translate-y-[-4px]"
          style={{ transitionDelay: "400ms" }}
        >
          <div className="w-24 h-24 rounded-full bg-white shadow-sm border border-[#051321]/5 flex items-center justify-center text-[#0f766e] group-hover:shadow-md transition-all duration-300 relative bg-white">
            <div className="relative flex items-center justify-center">
              <svg className="w-16 h-16 transform -rotate-90">
                <circle
                  className="text-surface-container-highest"
                  cx="32"
                  cy="32"
                  fill="transparent"
                  r="28"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <circle
                  className="text-[#0f766e]"
                  cx="32"
                  cy="32"
                  fill="transparent"
                  r="28"
                  stroke="currentColor"
                  strokeDasharray="175.9"
                  strokeDashoffset="17.6"
                  strokeWidth="4"
                ></circle>
              </svg>
              <span className="absolute text-[10px] font-bold">99.8%</span>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-display text-h3 text-[#051321]">Evidence-Based Score</h3>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              Results are combined into a transparent authenticity score.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
