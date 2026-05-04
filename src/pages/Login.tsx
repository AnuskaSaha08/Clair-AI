import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function Login() {
  useEffect(() => {
    // Add active class for reveal animation
    const timer = setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("active"));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Home CTA */}
      <Link to="/" className="absolute top-6 left-6 flex items-center gap-2 text-primary hover:text-secondary transition-colors font-label-md bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-200 shadow-sm z-50 group">
        <span className="material-symbols-outlined text-lg transition-transform group-hover:-translate-x-1">arrow_back</span>
        Home
      </Link>

      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full space-y-8 reveal relative z-10">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 group cursor-pointer justify-center mb-6">
            <div className="relative flex items-center justify-center w-10 h-10 bg-[#051321] rounded-lg mr-1 transition-transform group-hover:rotate-6">
              <span className="text-white font-black text-xl leading-none font-display">C</span>
              <span
                className="material-symbols-outlined absolute -right-2 -bottom-2 text-[#0f766e] text-xl bg-[#FAEFD4] rounded-full"
                style={{ fontVariationSettings: '"wght" 700' }}
              >
                search
              </span>
            </div>
            <span className="font-black tracking-tighter text-[#051321] font-display text-4xl">Clair</span>
          </Link>
          <h2 className="mt-2 text-center font-display text-3xl text-primary">Welcome back</h2>
          <p className="mt-2 text-center text-body-md text-on-surface-variant">
            Please enter your details to access your dashboard.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-premium hero-card-container">
          <form className="space-y-6" action="#" method="POST">
            <div className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-primary mb-1">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none relative block w-full px-4 py-3 bg-surface-container-low border border-slate-200 placeholder-slate-400 text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all sm:text-sm font-body-md"
                  placeholder="hello@example.com"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="password" className="block text-sm font-semibold text-primary">
                    Password
                  </label>
                  <a href="#" className="font-semibold text-xs text-secondary hover:text-[#0f1d2b] transition-colors">
                    Forgot password?
                  </a>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="appearance-none relative block w-full px-4 py-3 bg-surface-container-low border border-slate-200 placeholder-slate-400 text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all sm:text-sm font-body-md"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-secondary focus:ring-secondary border-gray-300 rounded cursor-pointer"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-on-surface-variant cursor-pointer">
                Remember for 30 days
              </label>
            </div>

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-primary hover:bg-[#0f1d2b] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary shadow-premium transition-all overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Sign in
                  <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </span>
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-on-surface-variant">
              Don't have an account?{" "}
              <Link to="/signup" className="font-bold text-secondary hover:text-primary transition-colors">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
