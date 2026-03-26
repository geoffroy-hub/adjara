# Boutique Élégante - Site e-commerce

Un site web e-commerce moderne et responsive construit avec React, Vite et Tailwind CSS.

## 🛍️ Fonctionnalités

### 🎯 Fonctionnalités principales
- **Catalogue produits complet** avec filtres par catégories
- **Système de panier** avec gestion des quantités
- **Interface utilisateur moderne** avec design responsive
- **Barre de recherche** pour trouver rapidement des produits
- **Filtres avancés** par prix, popularité et nouveautés
- **Mode d'affichage** grille ou liste

### 🛒 Panier d'achat
- Ajout/suppression de produits
- Modification des quantités
- Calcul automatique des totaux
- Livraison gratuite à partir de 50€
- Panier latéral accessible à tout moment

### 📱 Design responsive
- Adapté à tous les écrans (mobile, tablette, desktop)
- Navigation intuitive
- Interface utilisateur optimisée

## 🏗️ Structure du projet

```
src/
├── components/          # Composants React
│   ├── Header.tsx      # En-tête avec navigation
│   ├── HeroSection.tsx # Section hero principale
│   ├── FilterBar.tsx   # Barre de filtres
│   ├── ProductCard.tsx # Carte produit individuelle
│   ├── CartSidebar.tsx # Panier latéral
│   └── Footer.tsx      # Pied de page
├── data/
│   └── products.ts     # Données des produits
├── App.tsx            # Composant principal
└── main.tsx          # Point d'entrée
```

## 🚀 Installation et exécution

### Prérequis
- Node.js 16+ et npm

### Installation
```bash
npm install
```

### Développement
```bash
npm run dev
```

### Production
```bash
npm run build
npm run preview
```

## 🎨 Technologies utilisées

- **React 18** - Bibliothèque UI
- **Vite** - Build tool rapide
- **Tailwind CSS** - Framework CSS utilitaire
- **TypeScript** - Typage statique
- **Lucide React** - Icônes modernes

## 📦 Données des produits

Le site inclut 8 produits de démonstration dans les catégories :
- Électronique
- Accessoires
- Vêtements
- Chaussures

Chaque produit contient :
- Nom et description
- Prix et prix original (pour les promotions)
- Image de présentation
- Catégorie et tags
- Note et nombre d'avis
- Statut de stock

## 🎯 Fonctionnalités techniques

### Filtrage et tri
- Filtrage par catégories
- Tri par prix (croissant/décroissant)
- Tri par popularité
- Tri par meilleures notes
- Filtre nouveautés

### Panier
- Stockage en mémoire
- Calcul automatique des totaux
- Gestion des quantités
- Indicateur visuel du nombre d'articles

### Interface utilisateur
- Design moderne avec gradients
- Animations et transitions
- États de chargement
- Messages d'erreur
- Feedback utilisateur

## 📱 Responsive design

Le site est entièrement responsive avec des breakpoints pour :
- **Mobile** (< 640px)
- **Tablette** (640px - 1024px)
- **Desktop** (> 1024px)

## 🔧 Configuration

### Variables d'environnement
Créer un fichier `.env` à la racine :
```env
VITE_API_URL=http://localhost:3000
```

### Personnalisation
- Modifier les couleurs dans `tailwind.config.js`
- Ajouter des produits dans `src/data/products.ts`
- Personnaliser les composants dans `src/components/`

## 📄 Licence

Projet open-source sous licence MIT.

## 👥 Auteur

Site e-commerce développé avec React, Vite et Tailwind CSS.

---

**Note** : Ce projet est une démonstration avec des données fictives. Les images proviennent d'Unsplash et sont utilisées à des fins de démonstration uniquement.