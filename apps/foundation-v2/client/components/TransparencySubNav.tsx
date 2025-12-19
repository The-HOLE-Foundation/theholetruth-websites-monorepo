import { useLocation } from "react-router-dom";

export default function TransparencySubNav() {
  const location = useLocation();

  const navItems = [
    { href: "/transparency-map", label: "Interactive Map", icon: "🗺️" },
    { href: "/wiki", label: "Wiki", icon: "📚" },
    { href: "/foia-generator", label: "FOIA Generator", icon: "✍️" },
  ];

  const isActive = (path: string) => {
    if (path === "/wiki") {
      return location.pathname === "/wiki" || location.pathname.startsWith("/wiki/");
    }
    return location.pathname === path;
  };

  return (
    <div className="w-full bg-brand-martinique border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="flex items-center gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-4 py-3 font-muller text-sm font-medium whitespace-nowrap transition-all border-b-2 ${
                isActive(item.href)
                  ? "text-brand-orange border-brand-orange"
                  : "text-white/70 border-transparent hover:text-white hover:border-white/30"
              }`}
            >
              <span className="mr-2">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
