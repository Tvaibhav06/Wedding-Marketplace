import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface NavbarProps {
  transparent?: boolean;
}

export function Navbar({ transparent = false }: NavbarProps) {
  const { user, isLoggedIn, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!transparent) return;
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparent]);

  const isTransparent = transparent && !scrolled;

  const navLinks = [
    { label: "Vendors", to: "/vendors" },
    { label: "About", to: "/about" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? "bg-transparent border-b border-transparent"
            : "bg-white border-b border-warm-border"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-10">
          <div className="flex items-center h-[72px]">
            {/* Logo */}
            <Link
              to="/"
              className={`font-heading text-2xl font-semibold no-underline tracking-[0.01em] mr-auto ${
                isTransparent ? "text-white" : "text-neutral-dark"
              }`}
            >
              Vi<span className="text-brand">●</span>vah
            </Link>

            {/* Center nav links — desktop */}
            <div className="hidden md:flex gap-8 mr-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-body text-[15px] no-underline pb-0.5 transition-colors duration-200 hover:text-brand ${
                    location.pathname === link.to
                      ? "border-b-2 border-brand"
                      : "border-b-2 border-transparent"
                  } ${
                    isTransparent ? "text-white/90" : "text-neutral-mid"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right side — desktop */}
            <div className="hidden md:flex items-center gap-3">
              {isLoggedIn && user ? (
                <>
                  <Link
                    to="/dashboard"
                    className={`font-body text-sm no-underline ${
                      location.pathname === "/dashboard"
                        ? "border-b border-brand"
                        : ""
                    } ${
                      isTransparent ? "text-white/90" : "text-brand"
                    }`}
                  >
                    Dashboard
                  </Link>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white font-body text-xs font-semibold">
                      {user.initials}
                    </div>
                    <span
                      className={`font-body text-sm ${
                        isTransparent ? "text-white/90" : "text-neutral-mid"
                      }`}
                    >
                      {user.name}
                    </span>
                  </div>
                  <button
                    onClick={logout}
                    className={`font-body text-sm bg-transparent border-none cursor-pointer px-2 py-1 ${
                      isTransparent ? "text-white/70" : "text-neutral-muted"
                    }`}
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className={`font-body text-[15px] font-medium no-underline border-[1.5px] rounded-lg px-5 py-2.5 transition-colors duration-200 ${
                      isTransparent
                        ? "text-white/90 border-white/60 hover:bg-white/10"
                        : "text-brand border-brand hover:bg-brand-light"
                    }`}
                  >
                    Log In
                  </Link>
                  <Link
                    to="/signup"
                    className="font-body text-[15px] font-medium text-white no-underline bg-brand hover:bg-brand-dark rounded-lg px-5 py-2.5 transition-colors duration-200"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              className={`flex md:hidden bg-transparent border-none cursor-pointer p-1 ${
                isTransparent ? "text-white" : "text-neutral-dark"
              }`}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/40"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="absolute top-0 right-0 bottom-0 w-[280px] bg-white p-6 flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center">
              <span className="font-heading text-2xl font-semibold text-neutral-dark">
                Vi<span className="text-brand">●</span>vah
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="bg-transparent border-none cursor-pointer text-neutral-dark"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {[
                ...navLinks,
                ...(isLoggedIn ? [{ label: "Dashboard", to: "/dashboard" }] : []),
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="font-body text-base text-neutral-mid no-underline py-2 border-b border-warm-bg"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-3 mt-auto">
              {isLoggedIn ? (
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="font-body text-[15px] font-medium text-brand bg-transparent border-[1.5px] border-brand rounded-lg py-3 px-7 cursor-pointer"
                >
                  Log Out
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="font-body text-[15px] font-medium text-brand no-underline border-[1.5px] border-brand rounded-lg py-3 px-7 text-center"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="font-body text-[15px] font-medium text-white no-underline bg-brand rounded-lg py-3 px-7 text-center"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
