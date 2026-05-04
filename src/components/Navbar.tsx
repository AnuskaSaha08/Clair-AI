import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${loaded ? "loaded opacity-100 translate-y-0" : "opacity-0 -translate-y-2"} ${
        scrolled ? "nav-scrolled" : ""
      }`}
    >
      <div
        id="nav-content"
        className={`max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center transition-all duration-500 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link to="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="relative flex items-center justify-center w-8 h-8 bg-[#051321] rounded-lg mr-1 transition-transform group-hover:rotate-6">
            <span className="text-white font-black leading-none font-display">C</span>
            <span
              className="material-symbols-outlined absolute -right-1 -bottom-1 text-[#0f766e] text-lg bg-[#FAEFD4] rounded-full"
              style={{ fontVariationSettings: '"wght" 700' }}
            >
              search
            </span>
          </div>
          <span className="font-black tracking-tighter text-[#051321] font-display text-3xl">Clair</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 font-manrope text-sm font-semibold tracking-tight">
          <a href="#hero" className="text-[#051321] nav-link nav-link-animated">Features</a>
          <a href="#pipeline" className="text-[#051321]/70 hover:text-[#051321] transition-colors nav-link nav-link-animated">About</a>
          <a href="#" className="text-[#051321]/70 hover:text-[#051321] transition-colors nav-link nav-link-animated">Docs</a>
          <a href="#" className="text-[#051321]/70 hover:text-[#051321] transition-colors nav-link nav-link-animated">Demo</a>
          <a href="#" className="text-[#051321]/70 hover:text-[#051321] transition-colors nav-link nav-link-animated">Blogs</a>
          <a href="#footer" className="text-[#051321]/70 hover:text-[#051321] transition-colors nav-link nav-link-animated">Contact</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="font-manrope text-sm font-semibold text-[#051321]/70 hover:text-[#051321] transition-colors nav-link-animated">
            Log In
          </Link>
          <Link to="/signup" className="bg-[#051321] text-white px-5 py-2 rounded-lg font-manrope text-sm font-semibold shadow-premium hover:bg-[#0f1d2b] transition-colors nav-link-animated">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
