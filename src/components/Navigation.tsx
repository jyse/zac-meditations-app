import { NavLink } from "react-router-dom";
import { Home, Calendar, Library, TrendingUp, Settings, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

export const Navigation = () => {
  const links = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/schedule", icon: Calendar, label: "Plan" },
    { to: "/library", icon: Library, label: "Library" },
    { to: "/progress", icon: TrendingUp, label: "Progress" },
    { to: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <>
      {/* Desktop navigation */}
      <nav className="hidden md:block glass-card mx-4 mt-4 rounded-2xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Circle className="w-8 h-8 text-primary animate-breathe" />
              <h1 className="text-2xl font-serif font-semibold glow-text">
                Sacred Flow
              </h1>
            </div>

            <div className="flex items-center gap-2">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300",
                      isActive
                        ? "bg-primary/20 text-primary shadow-lg shadow-primary/20"
                        : "text-muted-foreground hover:bg-muted/30 hover:text-foreground"
                    )
                  }
                >
                  <link.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{link.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile header */}
      <div className="md:hidden glass-card mx-3 mt-3 rounded-2xl">
        <div className="px-4 py-3 flex items-center justify-center gap-2">
          <Circle className="w-6 h-6 text-primary animate-breathe" />
          <h1 className="text-lg font-serif font-semibold glow-text">
            Sacred Flow
          </h1>
        </div>
      </div>

      {/* Mobile bottom navigation - optimized touch targets */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe">
        <div className="glass-card rounded-t-3xl border-t border-primary/20">
          <div className="grid grid-cols-5 px-2 py-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                className={({ isActive }) =>
                  cn(
                    "flex flex-col items-center justify-center gap-1 rounded-2xl py-2 px-1 transition-all duration-300 min-h-[60px]",
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground active:bg-muted/20"
                  )
                }
              >
                <link.icon className="w-6 h-6" />
                <span className="text-[10px] font-medium leading-tight">{link.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
