export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  tags: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Montre Élégante Classique",
    description: "Montre-bracelet en acier inoxydable avec cadran bleu et bracelet en cuir",
    price: 249.99,
    originalPrice: 299.99,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&auto=format&fit=crop",
    category: "Accessoires",
    rating: 4.8,
    reviews: 124,
    inStock: true,
    tags: ["nouveau", "tendance", "luxe"]
  },
  {
    id: 2,
    name: "Sac à Main en Cuir",
    description: "Sac à main en cuir véritable avec compartiment intérieur organisé",
    price: 189.99,
    originalPrice: 229.99,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w-800&auto=format&fit=crop",
    category: "Accessoires",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    tags: ["cuir", "élégant", "pratique"]
  },
  {
    id: 3,
    name: "Chaussures de Sport Premium",
    description: "Chaussures de running avec amorti avancé et semelle respirante",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop",
    category: "Chaussures",
    rating: 4.7,
    reviews: 156,
    inStock: true,
    tags: ["sport", "confort", "nouveau"]
  },
  {
    id: 4,
    name: "Casque Audio Sans Fil",
    description: "Casque audio avec réduction de bruit active et autonomie 30h",
    price: 199.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop",
    category: "Électronique",
    rating: 4.9,
    reviews: 203,
    inStock: true,
    tags: ["audio", "technologie", "sans-fil"]
  },
  {
    id: 5,
    name: "Lunettes de Soleil Design",
    description: "Lunettes de soleil polarisées avec monture légère et protection UV400",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop",
    category: "Accessoires",
    rating: 4.5,
    reviews: 67,
    inStock: true,
    tags: ["soleil", "style", "protection"]
  },
  {
    id: 6,
    name: "Veste en Doudoune",
    description: "Veste d'hiver imperméable avec capuche amovible et isolation thermique",
    price: 179.99,
    originalPrice: 219.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop",
    category: "Vêtements",
    rating: 4.4,
    reviews: 92,
    inStock: true,
    tags: ["hiver", "chaud", "pratique"]
  },
  {
    id: 7,
    name: "Smartphone Haut de Gamme",
    description: "Smartphone avec écran AMOLED 6.7\", triple appareil photo et charge rapide",
    price: 899.99,
    originalPrice: 999.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop",
    category: "Électronique",
    rating: 4.8,
    reviews: 312,
    inStock: true,
    tags: ["technologie", "nouveau", "premium"]
  },
  {
    id: 8,
    name: "Montre Connectée Sport",
    description: "Montre connectée avec suivi d'activité, fréquence cardiaque et GPS intégré",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop",
    category: "Électronique",
    rating: 4.7,
    reviews: 178,
    inStock: true,
    tags: ["sport", "connecté", "santé"]
  }
];

export const categories = [
  "Tous",
  "Électronique",
  "Accessoires",
  "Vêtements",
  "Chaussures",
  "Maison"
];