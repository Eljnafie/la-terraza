import React from "react";
import { MenuItem as MenuItemType } from "../types";

export interface MenuItemProps {
  item: MenuItemType;
}

export const MenuItem: React.FC<MenuItemProps> = ({ item }) => {
  return (
    <div className="flex flex-col py-3 border-b border-cyan-900/10 last:border-b-0">
      <div className="flex justify-between items-baseline gap-4 w-full">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 flex-1">
          <h4 className="font-sans font-medium text-lg leading-tight text-left">{item.name}</h4>
          {item.nameAr && (
            <h4 dir="rtl" className="font-sans font-medium text-lg leading-tight text-cyan-800 text-right sm:text-left">{item.nameAr}</h4>
          )}
        </div>
        <div className="flex-shrink-0 font-sans font-semibold text-teal-700 whitespace-nowrap">
          {typeof item.price === "number" ? `${item.price} DH` : item.price}
        </div>
      </div>
      {(item.description || item.descriptionAr) && (
        <div className="flex flex-col sm:flex-row justify-between gap-2 mt-1 sm:pr-12">
          {item.description && (
            <p className="font-sans text-sm text-cyan-800/70 leading-snug flex-1 text-left">
              {item.description}
            </p>
          )}
          {item.descriptionAr && (
            <p dir="rtl" className="font-sans text-sm text-cyan-800/70 leading-snug flex-1 sm:text-right text-right">
              {item.descriptionAr}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default MenuItem;
