export const CATEGORIES = {
  LOW_LIGHT: "Low-Light",
  PET_FRIENDLY: "Pet-Friendly",
  AIR_PURIFYING: "Air-Purifying",
};

export const products = [
  { id: "p1", name: "Snake Plant", price: 18, thumb: "/snake-plant.jpg", category: CATEGORIES.LOW_LIGHT },
  { id: "p2", name: "ZZ Plant", price: 22, thumb: "/zz.jpg", category: CATEGORIES.LOW_LIGHT },
  { id: "p3", name: "Areca Palm", price: 30, thumb: "/ap.jpg", category: CATEGORIES.AIR_PURIFYING },
  { id: "p4", name: "Spider Plant", price: 15, thumb: "/sp.jpg", category: CATEGORIES.AIR_PURIFYING },
  { id: "p5", name: "Parlor Palm", price: 20, thumb: "/pp.jpg", category: CATEGORIES.PET_FRIENDLY },
  { id: "p6", name: "Calathea",   price: 25, thumb: "/c.jpg", category: CATEGORIES.PET_FRIENDLY },
];
