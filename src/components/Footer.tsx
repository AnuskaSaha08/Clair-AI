import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="reveal w-full bg-[#FAEFD4] border-t border-[#051321]/10 pt-24 pb-12" id="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="space-y-4 max-w-xs">
            <div className="flex items-center gap-2">
              <div className="relative flex items-center justify-center w-7 h-7 bg-[#051321] rounded-md mr-1">
                <span className="text-white font-black text-lg leading-none font-display">C</span>
                <span
                  className="material-symbols-outlined absolute -right-1 -bottom-1 text-[#0f766e] text-sm bg-[#FAEFD4] rounded-full"
                  style={{ fontVariationSettings: '"wght" 700' }}
                >
                  search
                </span>
              </div>
              <span className="text-lg font-bold text-[#051321]">Clair</span>
            </div>
            <p className="text-sm text-on-surface-variant">
              Empowering digital citizens with critical thinking infrastructure for the next era of news.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 md:gap-24">
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-[#051321]">Platform</h4>
              <ul className="space-y-2 font-manrope text-xs font-medium uppercase tracking-widest">
                <li>
                  <Link to="/" className="text-[#051321]/60 hover:text-[#0f766e] transition-all">
                    Features
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-[#051321]/60 hover:text-[#0f766e] transition-all">
                    Analysis Tools
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-[#051321]/60 hover:text-[#0f766e] transition-all">
                    GitHub
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-[#051321]">Intelligence</h4>
              <ul className="space-y-2 font-manrope text-xs font-medium uppercase tracking-widest">
                <li>
                  <Link to="/" className="text-[#051321]/60 hover:text-[#0f766e] transition-all">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-[#051321]/60 hover:text-[#0f766e] transition-all">
                    Methodology
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-[#051321]/60 hover:text-[#0f766e] transition-all">
                    Trust Center
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-[#051321]">Legal</h4>
              <ul className="space-y-2 font-manrope text-xs font-medium uppercase tracking-widest">
                <li>
                  <Link to="/" className="text-[#051321]/60 hover:text-[#0f766e] transition-all">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-[#051321]/60 hover:text-[#0f766e] transition-all">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link to="/" className="text-[#051321]/60 hover:text-[#0f766e] transition-all">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#051321]/5 gap-4">
          <p className="text-xs text-on-surface-variant">© 2026 Clair Intelligence. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/" className="material-symbols-outlined text-on-surface-variant hover:text-[#0f766e] transition-all hover:scale-110">
              public
            </Link>
            <Link to="/" className="material-symbols-outlined text-on-surface-variant hover:text-[#0f766e] transition-all hover:scale-110">
              terminal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
