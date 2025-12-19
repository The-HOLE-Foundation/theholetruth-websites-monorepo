import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "@hole/shared/auth";
import Lottie from "lottie-react";
import animationData from "@/assets/animations/HOLE-Icon-Optimized-Lottie-json.json";
import logoLight from "@/assets/logo/hole-logo-light.svg";

export default function NewNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, isLoading, user, loginWithRedirect, logout } =
    useAuth();

  const navLinks = [
    { href: "/transparency-map", label: "Transparency Map" },
    { href: "/wiki", label: "Wiki" },
    { href: "/foia-generator", label: "FOIA Generator", badge: "New" },
    { href: "/donate", label: "Donate" },
    { href: "/privacy", label: "Legal & Privacy" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        className="w-full relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #6C77BB 89.706%, #313655 29.575%)",
        }}
      >
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex items-center justify-between h-[84.375px]">
            {/* Logo */}
            <a href="/" className="flex items-center gap-3">
              <div className="w-[129px] h-[40px] relative">
                <img
                  src={logoLight}
                  alt="HOLE Foundation"
                  className="h-full w-auto"
                />
              </div>
            </a>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-10 flex-1 justify-center font-['AgencyFB',sans-serif] text-[24px] text-white">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#CBDBFF] transition-colors relative whitespace-nowrap"
                >
                  {link.label}
                  {link.badge && (
                    <span className="ml-1 font-['AgencyFB',sans-serif] font-bold text-[19px]">
                      ({link.badge})
                    </span>
                  )}
                </a>
              ))}
            </div>

            {/* Right Side: Login + Sign Up */}
            <div className="hidden lg:flex items-center gap-[22px]">
              {isLoading ? (
                <span className="text-white/50 font-['AgencyFB',sans-serif] text-[24px]">
                  Loading...
                </span>
              ) : isAuthenticated ? (
                <>
                  <span className="text-white font-['AgencyFB',sans-serif] text-[24px]">
                    {user?.name || user?.email}
                  </span>
                  <button
                    onClick={() =>
                      logout({
                        logoutParams: { returnTo: window.location.origin },
                      })
                    }
                    className="px-[24px] py-[8px] bg-[#454969] rounded-md text-[#ECEDFF] font-['AgencyFB',sans-serif] font-bold text-[19px] hover:bg-[#5a5f7f] transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => loginWithRedirect()}
                    className="text-white font-['AgencyFB',sans-serif] text-[24px] hover:text-[#CBDBFF] transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => loginWithRedirect()}
                    className="px-[24px] py-[8px] bg-[#454969] rounded-md text-[#ECEDFF] font-['AgencyFB',sans-serif] font-bold text-[19px] hover:bg-[#5a5f7f] transition-colors"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-[#CBDBFF] transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={closeMenu}
            aria-hidden="true"
          />

          {/* Menu Panel */}
          <div className="fixed top-[84.375px] left-0 right-0 bg-[#313655] border-b border-white/10 z-50 lg:hidden">
            <div className="px-6 py-4 space-y-3 max-h-[calc(100vh-84.375px)] overflow-y-auto">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block py-2 text-white font-['AgencyFB',sans-serif] text-[24px] hover:text-[#CBDBFF] transition-colors"
                  onClick={closeMenu}
                >
                  {link.label}
                  {link.badge && (
                    <span className="ml-1 font-bold text-[19px]">
                      ({link.badge})
                    </span>
                  )}
                </a>
              ))}
              <div className="border-t border-white/10 pt-4 mt-4 space-y-3">
                <div className="flex flex-col items-stretch gap-3 pt-2">
                  {isLoading ? (
                    <span className="text-white/50 font-['AgencyFB',sans-serif] text-[24px] text-center">
                      Loading...
                    </span>
                  ) : isAuthenticated ? (
                    <div className="space-y-3">
                      <div className="text-white font-['AgencyFB',sans-serif] text-[24px] text-center">
                        {user?.name || user?.email}
                      </div>
                      <button
                        onClick={() => {
                          logout({
                            logoutParams: {
                              returnTo: window.location.origin,
                            },
                          });
                          closeMenu();
                        }}
                        className="w-full px-[24px] py-[8px] bg-[#454969] rounded-md text-[#ECEDFF] font-['AgencyFB',sans-serif] font-bold text-[19px]"
                      >
                        Logout
                      </button>
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          loginWithRedirect();
                          closeMenu();
                        }}
                        className="w-full px-4 py-2 text-white font-['AgencyFB',sans-serif] text-[24px] border border-white/30 rounded hover:bg-white/10 transition-colors"
                      >
                        Login
                      </button>
                      <button
                        onClick={() => {
                          loginWithRedirect();
                          closeMenu();
                        }}
                        className="w-full px-[24px] py-[8px] bg-[#454969] rounded-md text-[#ECEDFF] font-['AgencyFB',sans-serif] font-bold text-[19px]"
                      >
                        Sign Up
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
