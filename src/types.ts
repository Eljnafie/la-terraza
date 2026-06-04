export interface MenuItem {
  name: string;
  nameAr?: string;
  price: number | string;
  description?: string;
  descriptionAr?: string;
}

export interface MenuSectionType {
  title: string;
  titleAr?: string;
  subtitle?: string;
  subtitleAr?: string;
  items: MenuItem[];
}

export interface MenuData {
  [key: string]: MenuSectionType;
}
