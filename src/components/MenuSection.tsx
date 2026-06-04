import React from "react";
import MenuItem from "./MenuItem";
import { MenuSectionType } from "../types";

interface MenuSectionProps {
  id: string;
  section: MenuSectionType;
  icon?: React.ReactNode;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ id, section, icon }) => {
  return (
    <section id={id} className="scroll-mt-32 w-full max-w-3xl mx-auto mb-16 bg-white/60 backdrop-blur-sm rounded-2xl p-6 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 border-b border-cyan-800/10 pb-4">
        <div className="flex items-center gap-3">
          {icon && <div className="text-teal-600">{icon}</div>}
          <div>
            <h2 className="font-serif text-3xl font-semibold text-cyan-950 tracking-tight text-left">
              {section.title}
            </h2>
            {section.subtitle && (
              <p className="font-sans text-cyan-800/70 italic text-sm mt-1 text-left">{section.subtitle}</p>
            )}
          </div>
        </div>
        {section.titleAr && (
          <div dir="rtl" className="w-full sm:w-auto text-right sm:text-right">
            <h2 className="font-serif text-3xl font-semibold text-cyan-900/80 tracking-tight">
              {section.titleAr}
            </h2>
            {section.subtitleAr && (
              <p className="font-sans text-cyan-800/70 italic text-sm mt-1">{section.subtitleAr}</p>
            )}
          </div>
        )}
      </div>
      
      <div className="flex flex-col">
        {section.items.map((item, index) => (
          <MenuItem key={`${item.name}-${index}`} item={item} />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
