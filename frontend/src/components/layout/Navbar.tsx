import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, Sparkles, Phone, Clock } from "lucide-react";
import { useState } from "react";

import { useAuth } from "../../context/AuthContext";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/#services" },
  { label: "Gallery", to: "/#gallery" },
  { label: "Booking", to: "/dashboard" },
  { label: "Contact", to: "/#contact" },
];

export const Navbar = () => {
  const { profile, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const onSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <header className="relative z-50 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white shadow-lg">
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative section-shell flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-display text-2xl group">
          <div className="relative">
            <Sparkles className="h-6 w-6 text-yellow-300 group-hover:rotate-12 transition-transform" />
            <div className="absolute -inset-1 bg-yellow-300/30 rounded-full blur-lg group-hover:bg-yellow-300/50 transition-colors" />
          </div>
          <span className="font-bold bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
            Glow Herbal
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.to} 
              className="relative text-white/90 hover:text-yellow-300 transition-colors duration-200 group"
            >
              {item.label}
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-300 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          {profile?.role === "admin" && (
            <NavLink 
              className="rounded-xl border border-white/30 bg-white/10 px-4 py-2 hover:bg-white/20 transition-all duration-200 backdrop-blur-sm" 
              to="/admin"
            >
              Admin
            </NavLink>
          )}
          {!profile ? (
            <div className="flex items-center gap-3 ml-4">
              <Link 
                className="rounded-2xl border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20 transition-all duration-200 backdrop-blur-sm" 
                to="/auth/signin"
              >
                Sign In
              </Link>
              <Link 
                className="btn-primary bg-yellow-400 text-purple-900 hover:bg-yellow-300 shadow-lg transform hover:scale-105 transition-all duration-200" 
                to="/auth/signup"
              >
                Sign Up
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3 ml-4">
              <div className="hidden lg:flex items-center gap-4 text-xs text-white/70">
                <div className="flex items-center gap-1">
                  <Phone className="h-3 w-3" />
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>Quick Booking</span>
                </div>
              </div>
              <button 
                className="rounded-2xl border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/20 transition-all duration-200 backdrop-blur-sm" 
                type="button" 
                onClick={() => void onSignOut()}
              >
                Logout
              </button>
            </div>
          )}
        </nav>

        <button
          className="rounded-xl border border-white/40 bg-white/10 p-3 md:hidden hover:bg-white/20 transition-all duration-200 backdrop-blur-sm"
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen && (
        <div className="relative border-t border-white/20 bg-black/10 backdrop-blur-sm md:hidden">
          <div className="section-shell py-4">
            <div className="flex flex-col gap-2 text-sm">
              {navItems.map((item) => (
                <a 
                  key={item.label} 
                  href={item.to} 
                  className="rounded-xl px-4 py-3 hover:bg-white/10 transition-colors duration-200 flex items-center justify-between" 
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{item.label}</span>
                  <div className="w-2 h-2 bg-yellow-300 rounded-full" />
                </a>
              ))}
              <div className="border-t border-white/20 pt-2 mt-2">
                {!profile ? (
                  <div className="flex flex-col gap-2">
                    <Link 
                      className="rounded-xl border border-white/40 px-4 py-3 text-center hover:bg-white/10 transition-colors duration-200" 
                      to="/auth/signin" 
                      onClick={() => setMobileOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link 
                      className="rounded-xl bg-yellow-400 text-purple-900 px-4 py-3 text-center font-semibold hover:bg-yellow-300 transition-colors duration-200" 
                      to="/auth/signup" 
                      onClick={() => setMobileOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </div>
                ) : (
                  <button
                    className="rounded-xl border border-white/40 px-4 py-3 text-left hover:bg-white/10 transition-colors duration-200 w-full"
                    type="button"
                    onClick={() => {
                      void onSignOut();
                      setMobileOpen(false);
                    }}
                  >
                    Logout
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
