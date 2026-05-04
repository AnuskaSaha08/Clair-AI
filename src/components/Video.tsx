// Video component

export default function Video() {
  return (
    <section className="reveal max-w-7xl mx-auto px-6 md:px-12 py-24 space-y-stack-lg" id="video">
      <div className="text-center space-y-stack-sm">
        <h2 className="font-h1 text-h1 text-[#051321]">See Clair in Action</h2>
      </div>
      <div className="max-w-5xl mx-auto group cursor-pointer stagger-item">
        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-premium border border-[#051321]/5 transition-all duration-500 hover:shadow-[0px_30px_60px_rgba(58,72,88,0.25)]">
          <img
            alt="Clair Analysis Dashboard"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhN2hII8CLZy0QohmuqrjMn3BGNOTtfA1Msbx_qWq2YMgQCnn8yM5B3z9YWw4GNz8mZ5e-gTPxf_XyH-y2n2XmyrxyMY1uuNCH-fTuwr3US4nxR8svbYW1stZRHgdN-mD8hE3wj9oCi7WCX4HPrBSTj9y6-VseOb5cXnwEr-hePLLTFDTJ8uzi4EfP1WsGf1b28NFI4G1aMh_z-_I1LNKfm_m4halHJBcImQlN9TjuKhd3YYrbk3EpjrDwI0VjDash1LZfVuZ62A"
          />
          <div className="absolute inset-0 bg-[#051321]/20 flex items-center justify-center transition-colors group-hover:bg-[#051321]/10">
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:bg-white/30">
              <span
                className="material-symbols-outlined text-white text-5xl translate-x-1"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                play_arrow
              </span>
            </div>
          </div>
        </div>
        <p className="text-center mt-stack-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
          Watch how Clair processes complex narratives in real-time to deliver evidence-based clarity.
        </p>
      </div>
    </section>
  );
}
