import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "@hole/shared/auth";
import { Button } from "@hole/tailgrids-components";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, isLoading, user, loginWithRedirect, logout } = useAuth();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/mission", label: "Mission" },
    { href: "/who-we-are", label: "Who We Are" },
    { href: "/funding", label: "Funding" },
    { href: "/transparency-map", label: "Transparency Map" },
  ];

  const footerLinks = [{ href: "/privacy", label: "Privacy" }];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="w-full bg-brand-martinique border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-8 xl:px-[135px]">
          <div className="flex items-center justify-between h-[90px]">
            {/* Logo */}
            <a href="/" className="flex items-center">
              <img
                src="/assets/images/hole-logo-header.svg"
                alt="HOLE Foundation"
                className="h-[64px] w-auto"
              />
            </a>

            {/* Desktop Menu */}
            <div className="hidden xl:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white font-agency text-xl font-bold hover:text-brand-orange hover:scale-105 transition-all duration-300 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/70 font-agency text-sm font-medium hover:text-white transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right Side: Login + Sign Up / User Menu */}
            <div className="hidden xl:flex items-center gap-4">
              {isLoading ? (
                <span className="text-white/50 font-agency text-sm">Loading...</span>
              ) : isAuthenticated ? (
                <>
                  <span className="text-white font-agency text-sm mr-2">
                    {user?.name || user?.email}
                  </span>
                  <Button
                    onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => loginWithRedirect()}
                    className="px-4 py-2 text-white font-agency text-sm font-medium border border-white/30 rounded hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    Login
                  </button>
                  <Button onClick={() => loginWithRedirect()}>
                    Sign Up
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden p-2 text-white hover:text-brand-orange transition-colors"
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
            className="fixed inset-0 bg-black/50 z-40 xl:hidden"
            onClick={closeMenu}
            aria-hidden="true"
          />

          {/* Menu Panel */}
          <div className="fixed top-[90px] left-0 right-0 bg-brand-martinique border-b border-white/10 z-50 xl:hidden">
            <div className="px-6 py-4 space-y-3 max-h-[calc(100vh-90px)] overflow-y-auto">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block py-2 text-white font-agency text-base font-medium hover:text-brand-orange transition-colors"
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              ))}
              <div className="border-t border-white/10 pt-4 mt-4 space-y-3">
                {footerLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block py-2 text-white/70 font-agency text-sm font-medium hover:text-white transition-colors"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="flex items-center gap-3 pt-2">
                  {isLoading ? (
                    <span className="text-white/50 font-agency text-lg">Loading...</span>
                  ) : isAuthenticated ? (
                    <div className="flex-1 space-y-3">
                      <div className="text-white font-agency text-lg text-center">
                        {user?.name || user?.email}
                      </div>
                      <Button
                        onClick={() => {
                          logout({ logoutParams: { returnTo: window.location.origin } });
                          closeMenu();
                        }}
                        className="w-full"
                      >
                        Logout
                      </Button>
                    </div>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          loginWithRedirect();
                          closeMenu();
                        }}
                        className="flex-1 px-4 py-2 text-white font-agency text-lg font-bold border-2 border-brand-orange rounded-md hover:bg-white/10 transition-colors"
                      >
                        Login
                      </button>
                      <Button
                        onClick={() => {
                          loginWithRedirect();
                          closeMenu();
                        }}
                        className="flex-1"
                      >
                        Sign Up
                      </Button>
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
