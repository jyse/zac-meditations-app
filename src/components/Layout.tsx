import { ReactNode } from "react";
import { Navigation } from "./Navigation";
import cosmicBg from "@/assets/cosmic-bg.jpg";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Cosmic background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${cosmicBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 cosmic-bg opacity-60" />
        <div className="absolute inset-0 aurora-bg animate-pulse-glow" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navigation />
        <main className="container mx-auto px-3 md:px-4 py-4 md:py-8 max-w-7xl">
          {children}
        </main>
      </div>
    </div>
  );
};

