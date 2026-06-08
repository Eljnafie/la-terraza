/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Coffee, Anchor, Utensils, Pizza, IceCream, ChefHat, Sunrise, Fish, Settings, Clock } from "lucide-react";
import { useMenu } from "./context/MenuContext";
import MenuSection from "./components/MenuSection";
import AdminPanel from "./components/AdminPanel";
import ReservationForm from "./components/ReservationForm";

export default function App() {
  const { menuList } = useMenu();
  const [activeSection, setActiveSection] = useState<string>("");
  const [view, setView] = useState<'menu' | 'admin' | 'reservation'>('menu');
  const navRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#admin') setView('admin');
      else if (hash === '#reservation') setView('reservation');
      else setView('menu');
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Handle active section on scroll
  useEffect(() => {
    if (view === 'admin') return;

    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let current = "";
      
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 180) {
          current = section.getAttribute("id") || "";
        }
      });
      
      if (current && current !== activeSection) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Trigger on mount or view change
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [view, activeSection]);

  // Synchronize horizontal scrolling of navigation bar
  useEffect(() => {
    if (navRef.current && activeSection) {
      const activeElement = navRef.current.querySelector(`[data-id="${activeSection}"]`) as HTMLElement;
      if (activeElement) {
        const container = navRef.current;
        const scrollLeft = activeElement.offsetLeft - container.clientWidth / 2 + activeElement.clientWidth / 2;
        container.scrollTo({ left: scrollLeft, behavior: "smooth" });
      }
    }
  }, [activeSection]);

  if (view === 'admin') {
    return <AdminPanel />;
  }
  if (view === 'reservation') {
    return <ReservationForm />;
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 120; // Account for sticky header
      const targetPosition = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
      setActiveSection(id);
    }
  };

  const navItems = Object.entries(menuList as Record<string, any>).map(([key, section]: [string, any]) => ({
    id: key,
    label: section.title,
    labelAr: section.titleAr
  }));

  const getIcon = (id: string) => {
    const lower = id.toLowerCase();
    if (lower.includes('drink') || lower.includes('caf') || lower.includes('boisson')) return <Coffee size={28} />;
    if (lower.includes('plat') || lower.includes('mer')) return <Anchor size={28} />;
    if (lower.includes('poisson') || lower.includes('fish')) return <Fish size={28} />;
    if (lower.includes('pizza')) return <Pizza size={28} />;
    if (lower.includes('glace') || lower.includes('dessert') || lower.includes('sweet')) return <IceCream size={28} />;
    if (lower.includes('petit') || lower.includes('breakfast') || lower.includes('ftour') || lower.includes('matin')) return <Sunrise size={28} />;
    return <Utensils size={28} />;
  };

  return (
    <div className="min-h-screen bg-[#fcf9f2] text-[#1e3c50] flex flex-col font-sans">
      {/* Header */}
      <header className="bg-[#1e3c50] text-[#fcf9f2] py-16 px-6 text-center relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none flex justify-between">
          <Anchor className="w-64 h-64 -ml-20 -mt-10 stroke-1" />
          <Fish className="w-96 h-96 -mr-20 -mb-20 stroke-1" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="bg-[#aaddcc] text-[#1e3c50] p-4 rounded-full mb-6 shadow-lg">
            <ChefHat size={48} strokeWidth={1.5} />
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight mb-4">
            LA TERRAZA
          </h1>
          <p className="text-[#aaddcc] uppercase tracking-[0.2em] font-medium text-sm md:text-balance mb-8">
            We cook it you enjoy it
          </p>
          <a
            href="#reservation"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-[#1e3c50] hover:bg-[#e4ebf0] rounded-full font-semibold transition-colors shadow-lg"
          >
            <Clock size={18} />
            Book a Table / حجز طاولة
          </a>
        </div>
      </header>

      {/* Dynamic Navigation */}
      <nav className="sticky top-0 z-40 bg-[#fcf9f2]/95 backdrop-blur-md border-b border-[#1e3c50]/10 shadow-sm transition-all duration-300">
        <div className="w-full max-w-5xl mx-auto px-4 relative">
          {/* Gradient Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#fcf9f2] to-transparent pointer-events-none z-10" />
          <ul ref={navRef} className="flex overflow-x-auto py-4 gap-2 md:gap-4 no-scrollbar hide-scroll relative scroll-smooth">
            {navItems.map((item) => (
              <li key={item.id} data-id={item.id} className="flex-shrink-0">
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-full flex flex-col items-center justify-center transition-all duration-300 ${
                    activeSection === item.id
                      ? "bg-[#1e3c50] text-[#fcf9f2] shadow-md"
                      : "bg-white text-[#1e3c50] hover:bg-[#e4ebf0] border border-[#1e3c50]/5"
                  }`}
                >
                  <span className="text-sm font-medium">{item.label}</span>
                  {item.labelAr && <span className="text-xs opacity-75 font-serif" dir="rtl">{item.labelAr}</span>}
                </button>
              </li>
            ))}
          </ul>
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#fcf9f2] to-transparent pointer-events-none z-10" />
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 px-4 py-12 md:py-20 w-full max-w-5xl mx-auto">
        {Object.entries(menuList as Record<string, any>).map(([key, section]: [string, any]) => (
           <MenuSection 
             key={key} 
             id={key} 
             section={section} 
             icon={getIcon(key)} 
           />
        ))}
      </main>

      {/* Footer */}
      <footer className="bg-[#1e3c50] text-[#fcf9f2] py-12 text-center border-t-4 border-[#aaddcc] relative group">
        <h2 className="font-serif text-3xl font-bold mb-4">LA TERRAZA</h2>
        <p className="text-[#aaddcc] text-sm opacity-80 mb-6">WE COOK IT YOU ENJOY IT</p>
        <p className="text-xs opacity-60">© {new Date().getFullYear()} La Terraza. All rights reserved.</p>
        
        {/* Admin Link - Hidden initially, appears on hover or via bottom click */}
        <div className="mt-8 pt-8 border-t border-[#fcf9f2]/10 max-w-xs mx-auto">
           <a 
             href="#admin" 
             className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/30 hover:text-white/80 transition-colors"
           >
             <Settings size={14} />
             Admin Configuration
           </a>
        </div>
      </footer>
    </div>
  );
}
