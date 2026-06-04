import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuData } from '../types';
import { menuData as defaultData } from '../data';

interface MenuContextType {
  menuList: MenuData;
  setMenuList: (newMenu: MenuData) => void;
  resetToDefault: () => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [menuList, setMenuListState] = useState<MenuData>(() => {
    try {
      const saved = localStorage.getItem('terraza_menu');
      return saved ? JSON.parse(saved) : defaultData;
    } catch (e) {
      console.error("Failed to parse menu from local storage", e);
      return defaultData;
    }
  });

  const setMenuList = (newMenu: MenuData) => {
    setMenuListState(newMenu);
    localStorage.setItem('terraza_menu', JSON.stringify(newMenu));
  };

  const resetToDefault = () => {
    setMenuListState(defaultData);
    localStorage.removeItem('terraza_menu');
  };

  return (
    <MenuContext.Provider value={{ menuList, setMenuList, resetToDefault }}>
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
}
