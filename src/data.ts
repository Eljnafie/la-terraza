import { MenuData } from "./types";

export const menuData: MenuData = {
  breakfast: {
    title: "Petit Déjeuner",
    titleAr: "فطور",
    items: [
      { name: "Ftour Chamali", nameAr: "فطور شمالي", price: 42, description: "2 oeufs, Fromage rouge, Cacher, Jben arabi, Fromage, Dinde fumé, Huile d'olives, Olive noire, Boisson chaude, Yaourt, Jus d'orange", descriptionAr: "بيضتان، جبن أحمر، كاشير، جبن عربي، جبن، داند مدخن، زيت زيتون، زيتون أسود، مشروب ساخن، ياغورت، عصير برتقال" },
      { name: "Ftour Khfif", nameAr: "فطور خفيف", price: 28, description: "1 oeuf, Fromage, Cacher, Jben arabi, Huile d'olives, Olive noire, Boisson chaude", descriptionAr: "بيضة واحدة، جبن، كاشير، جبن عربي، زيت زيتون، زيتون أسود، مشروب ساخن" },
      { name: "Ftour Fassi", nameAr: "فطور فاسي", price: 42, description: "Tagine Khlie, 2 oeufs, Boisson chaude, Yaourt, Jus d'orange", descriptionAr: "طاجين خليع، بيضتين، مشروب ساخن، ياغورت، عصير برتقال" },
      { name: "Ftour Holandaise", nameAr: "فطور هولندي", price: 45, description: "Omelette, Toast, Fromage rouge, Dinde fumé, Boisson chaude, Yaourt, Jus d'orange", descriptionAr: "أمليط، خبز مربع، جبن أحمر، داند مدخن، مشروب ساخن، ياغورت، عصير برتقال" },
      { name: "Ftour Beldi", nameAr: "فطور بلدي", price: 35, description: "Rghifa, Harcha, Amlou, Beurre, Miel, Jben, Olive, Boisson chaude", descriptionAr: "رغيفة، حرشة، أملو، زبدة، عسل، جبن، زيتون، مشروب ساخن" }
    ],
  },
  alacarte: {
      title: "À La Carte (Petit Déjeuner)",
      titleAr: "حسب الطلب",
      items: [
          { name: "2 Oeufs ou Omelette", nameAr: "بيضتان أو أومليت", price: 16 },
          { name: "Omelette au Fromage", nameAr: "أومليت بالجبنة", price: 23 },
          { name: "Omelette au Crevette", nameAr: "أومليت بالكمبة", price: 27 },
          { name: "Petit pain", nameAr: "بتيبان", price: 6 },
          { name: "Msemen", nameAr: "مسمن", price: 6 },
          { name: "Harcha", nameAr: "حرشة", price: 6 },
          { name: "Crouque Spécial", nameAr: "كروك سبيسيال", price: 30 }
      ]
  },
  hotDrinks: {
      title: "Boissons Chaudes",
      titleAr: "مشروبات ساخنة",
      items: [
          { name: "Café noir", nameAr: "قهوة سوداء", price: 13 },
          { name: "Café au lait", nameAr: "قهوة بالحليب", price: 14 },
          { name: "Thé vert", nameAr: "شاي أخضر", price: 12 },
          { name: "Thé Noir", nameAr: "شاي أسود", price: 12 },
          { name: "Lait chaud ou Froid", nameAr: "حليب ساخن أو بارد", price: 12 },
          { name: "Lait au chocolat", nameAr: "حليب بالشوكولاتة", price: 13 },
          { name: "Capuccino", nameAr: "كابتشينو", price: 16 },
          { name: "Nescafé", nameAr: "نسكافيه", price: 12 }
      ]
  },
  coldDrinks: {
      title: "Boissons Froides",
      titleAr: "مشروبات باردة",
      items: [
          { name: "Gazeuses", nameAr: "مشروبات غازية", price: 12 },
          { name: "Oulmes", nameAr: "أولماس", price: 12 },
          { name: "Red bul", nameAr: "ريد بل", price: 30 },
          { name: "Energie", nameAr: "إنرجي", price: 18 },
          { name: "Bio", nameAr: "بيو", price: 18 },
          { name: "Eau Grande", nameAr: "ماء كبيرة", price: 12 },
          { name: "Eau Petit", nameAr: "ماء صغيرة", price: 5 }
      ]
  },
  plats: {
      title: "Plats",
      titleAr: "أطباق",
      items: [
          { name: "Friture Frit ou grillé", nameAr: "فريتور مقلية أو مشوية", price: 90 },
          { name: "Calamar Frit ou grillé", nameAr: "كلمار مقلي أو مشوي", price: 80 },
          { name: "Sol Frit ou grillé", nameAr: "صول مقلي أو مشوي", price: 80 },
          { name: "Merlan Frit ou grillé", nameAr: "ميرلا مقلية أو مشوية", price: 80 },
          { name: "Crevette Frit ou grillé", nameAr: "كمبة مقلية أو مشوية", price: 90 },
          { name: "Paella", nameAr: "باييلا", price: 60 },
          { name: "Brochette de poisson", nameAr: "بروشيط سمك", price: 80 },
          { name: "Tagine fruit de mer", nameAr: "طاجن سمك", price: 70 },
          { name: "Chawarma", nameAr: "شوارما", price: 28 },
          { name: "Chawarma au plat", nameAr: "شوارما في صحن", price: 45 }
      ]
  },
  poissons: {
      title: "Poissons & Spécialités",
      titleAr: "أسماك",
      items: [
          { name: "Espadon", nameAr: "سبادا", price: 90 },
          { name: "Dorada", nameAr: "دورادا", price: "Sur Commande" },
          { name: "Pajau", nameAr: "باجاو", price: "Sur Commande" },
          { name: "Chargho", nameAr: "شارغو", price: "Sur Commande" },
          { name: "Lolou", nameAr: "لولو", price: "Sur Commande" }
      ]
  },
  pates: {
      title: "Pâtes",
      titleAr: "معجنات",
      subtitle: "(Spaghetti ou Tagliatelle)",
      items: [
          { name: "Napolitaine", nameAr: "نابوليتان", price: 32 },
          { name: "Bolonaise", nameAr: "كفتة", price: 49 },
          { name: "Poulet", nameAr: "دجاج", price: 49 },
          { name: "4 Fromages", nameAr: "4 فروماج", price: 45 },
          { name: "Charcuterie", nameAr: "شاركوتري", price: 49 },
          { name: "Fruits de mer", nameAr: "سمك", price: 59 }
      ]
  },
  burgers: {
      title: "Burgers",
      titleAr: "بورغو",
      items: [
          { name: "Burger Normal", nameAr: "برجر عادي", price: 28 },
          { name: "Cheese Burger", nameAr: "برجر بالجبنة", price: 30 },
          { name: "Egg Burger", nameAr: "برجر بالبيض", price: 30 },
          { name: "King Burger", nameAr: "برجر كينج", price: 35 },
          { name: "Chicken Burger", nameAr: "برجر دجاج", price: 30 }
      ]
  },
  pizzas: {
      title: "Pizzas",
      titleAr: "بيتزا",
      items: [
          { name: "Pizza margarita", nameAr: "بيتزا مارغريتا", price: 35 },
          { name: "Pizza bolognaise", nameAr: "بيتزا كفتة", price: 50 },
          { name: "Pizza végetarienne", nameAr: "بيتزا خضر", price: 45 },
          { name: "Pizza thon", nameAr: "بيتزا تون", price: 45 },
          { name: "Pizza poulet", nameAr: "بيتزا دجاج", price: 45 },
          { name: "Pizza fruits de mer", nameAr: "بيتزا سمك", price: 65 },
          { name: "Pizza 4 fromages", nameAr: "بيتزا 4 أجبان", price: 45 },
          { name: "Pizza 4 saisons", nameAr: "بيتزا 4 فصول", price: 55 },
          { name: "Pizza champignon", nameAr: "بيتزا فطر", price: 50 },
          { name: "Pizza royale", nameAr: "بيتزا رويال", price: 75 }
      ]
  },
  crepes: {
      title: "Crêpes Sucrée & Salée",
      titleAr: "كريب حلو و مالح",
      items: [
          { name: "Nature", nameAr: "عادي", price: 15 },
          { name: "Nutella", nameAr: "نوتيلا", price: 20 },
          { name: "Nutella Banane", nameAr: "نوتيلا موز", price: 25 },
          { name: "Miel au noix", nameAr: "عسل وجوز", price: 22 },
          { name: "Fruits", nameAr: "فواكه", price: 25 },
          { name: "Fromage", nameAr: "فروماج", price: 30 },
          { name: "Poulet", nameAr: "دجاج", price: 35 },
          { name: "Poulet Champignon", nameAr: "دجاج بالفطر", price: 40 },
          { name: "Charcuterie", nameAr: "شاركوتري", price: 35 },
          { name: "Fruits de Mer", nameAr: "سمك", price: 40 }
      ]
  },
  desserts: {
      title: "Desserts",
      titleAr: "ديسير",
      items: [
          { name: "Crème caramel", nameAr: "فلان", price: 15 },
          { name: "Tarte Citron", nameAr: "طرطة الليمون", price: 25 },
          { name: "Tarte Oreo", nameAr: "طرطة أوريو", price: 20 },
          { name: "Tiramisu", nameAr: "تيراميسو", price: 25 },
          { name: "Salade Fruits", nameAr: "سلطة فواكه", price: 25 }
      ]
  },
  glaces: {
      title: "Glaces",
      titleAr: "مثلجات",
      items: [
          { name: "Coupe Classic", nameAr: "كوب كلاسيكي", price: 36, description: "Vanille, Fraise, Chocolat", descriptionAr: "فانيليا، فراولة، شوكولاتة" },
          { name: "Coupe Tropicale", nameAr: "كوب طروبكال", price: 36, description: "Mangue, Citron, Chewing Gum", descriptionAr: "مانجو، ليمون، علكة" },
          { name: "Coupe Terrasa", nameAr: "كوب تيراسا", price: 42, description: "Caramel, Nougat, Fraise, Mangue", descriptionAr: "كراميل، نوجا، فراولة، مانجو" }
      ]
  }
};
