export type CategoryPhoto = {
  file: string;
  credit: string;
  source: string;
};

export const categoryPhotos: Record<string, CategoryPhoto | undefined> = {
  Kopi: {
    file: "coffee.jpg",
    credit: "Mike Kenneally",
    source: "https://unsplash.com/photos/coffee-bean-lot-TD4DBagg2wE",
  },
  Teh: {
    file: "tea.jpg",
    credit: "Aniketh Kanukurthi",
    source: "https://unsplash.com/photos/bowl-of-amber-liquid-in-foliage-Qaor6nxikUM",
  },
  Pemanis: {
    file: "sweetener.jpg",
    credit: "Art Rachen",
    source: "https://unsplash.com/photos/clear-glass-jar-with-brown-liquid-Asj5DFw8UAw",
  },
  Cokelat: {
    file: "chocolate.jpg",
    credit: "Tetiana Bykovets",
    source:
      "https://unsplash.com/photos/a-bar-of-chocolate-next-to-a-pile-of-nuts-7LKpstdOad0",
  },
  Rempah: {
    file: "spices.jpg",
    credit: "Tijana Drndarski",
    source:
      "https://unsplash.com/photos/brown-wooden-stick-with-white-background-HJfUAiy488A",
  },
  Camilan: {
    file: "snacks.jpg",
    credit: "Kischmisch",
    source:
      "https://unsplash.com/photos/a-pile-of-cashews-sitting-on-top-of-a-table-Su__nb7MsEo",
  },
};
