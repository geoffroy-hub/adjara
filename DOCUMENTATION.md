# Documentation du Site E-Commerce avec Admin Supabase

## 📋 Vue d'ensemble

Un site e-commerce complet avec système d'administration sécurisé utilisant Supabase pour l'authentification et la base de données.

## 🏗️ Architecture

### Frontend
- **React 18** avec TypeScript
- **Vite** pour le build rapide
- **Tailwind CSS** pour le styling
- **React Router DOM** pour la navigation
- **Lucide React** pour les icônes

### Backend (Supabase)
- **Base de données PostgreSQL**
- **Authentification intégrée**
- **Row Level Security (RLS)**
- **API REST/GraphQL**

## 📁 Structure des fichiers

```
src/
├── components/           # Composants React réutilisables
│   ├── Header.tsx       # Header avec navigation
│   ├── Footer.tsx       # Footer du site
│   ├── ProductCard.tsx  # Carte produit
│   ├── HeroSection.tsx  # Section hero
│   ├── FilterBar.tsx    # Barre de filtrage
│   ├── CartSidebar.tsx  # Panier latéral
│   └── ProtectedRoute.tsx # Route protégée
├── contexts/            # Contextes React
│   └── AuthContext.tsx  # Contexte d'authentification
├── pages/               # Pages de l'application
│   ├── LoginPage.tsx    # Page de connexion
│   └── AdminDashboard.tsx # Tableau de bord admin
├── lib/                 # Utilitaires et services
│   └── supabase.ts      # Client Supabase et services
├── App.tsx              # Composant principal
├── AppRoutes.tsx        # Configuration des routes
└── main.tsx             Point d'entrée
```

## 🔐 Système d'authentification

### Fonctionnalités
- ✅ Connexion/déconnexion sécurisée
- ✅ Protection des routes admin
- ✅ Vérification des droits admin
- ✅ Persistance de session
- ✅ Gestion des erreurs

### Configuration
1. **Variables d'environnement:**
   ```env
   VITE_SUPABASE_URL=https://votre-id.supabase.co
   VITE_SUPABASE_ANON_KEY=votre-cle-anonyme
   ```

2. **Base de données:** Exécuter `supabase_schema.sql`

3. **Utilisateur admin:** `admin@admin.com` / `admin123`

## 🛒 Fonctionnalités E-Commerce

### Frontend
- ✅ Catalogue produits avec filtres
- ✅ Panier d'achat fonctionnel
- ✅ Design responsive
- ✅ Animations et transitions
- ✅ Mode d'affichage (grille/liste)

### Backend (Supabase)
- ✅ CRUD complet des produits
- ✅ Gestion des commandes
- ✅ Suivi des stocks
- ✅ Statistiques en temps réel

## 🛠️ Tableau de bord Admin

### Statistiques
- ✅ Nombre total de produits
- ✅ Commandes en cours
- ✅ Revenu total
- ✅ Commandes en attente

### Gestion des produits
- ✅ Ajouter/modifier/supprimer
- ✅ Gestion des stocks
- ✅ Catégorisation
- ✅ Produits en vedette

### Gestion des commandes
- ✅ Vue d'ensemble des commandes
- ✅ Modification du statut
- ✅ Détails des commandes
- ✅ Historique

## 🗄️ Base de données Supabase

### Tables principales
1. **products**
   - `id` (UUID, clé primaire)
   - `name`, `description`, `price`
   - `category`, `image_url`, `stock`
   - `rating`, `featured`, `created_at`

2. **orders**
   - `id`, `user_id`, `total_amount`
   - `status`, `shipping_address`, `created_at`

3. **order_items**
   - `id`, `order_id`, `product_id`
   - `quantity`, `price_at_time`

4. **user_profiles**
   - `id` (référence auth.users)
   - `email`, `full_name`, `is_admin`

### Sécurité (RLS)
- **Produits:** Lecture publique, écriture admin seulement
- **Commandes:** Utilisateurs voient leurs commandes, admins voient tout
- **Profils:** Utilisateurs gèrent leur propre profil

## 🚀 Déploiement

### Développement local
```bash
npm install
npm run dev
```

### Build pour production
```bash
npm run build
```

### Variables d'environnement requises
```env
VITE_SUPABASE_URL=https://votre-id.supabase.co
VITE_SUPABASE_ANON_KEY=votre-cle-anonyme
```

## 🔧 Scripts disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Build pour production
- `npm run preview` - Prévisualise le build

## 📱 Responsive Design

- **Mobile:** Navigation hamburger, panier latéral
- **Tablette:** Layout adaptatif
- **Desktop:** Interface complète avec sidebar

## 🎨 Design System

### Couleurs
- **Primaire:** Bleu (`#3b82f6` → `#8b5cf6`)
- **Secondaire:** Violet (`#8b5cf6`)
- **Arrière-plan:** Gris clair (`#f9fafb`)
- **Texte:** Gris foncé (`#1f2937`)

### Typographie
- **Titres:** Inter, bold
- **Corps:** Inter, regular
- **Code:** JetBrains Mono

### Composants
- Cartes avec ombres et bordures arrondies
- Boutons avec gradients
- Modales avec overlay
- Tableaux responsifs

## 🔄 Flux de données

1. **Client** → **Supabase Auth** (Authentification)
2. **Client** → **Supabase DB** (CRUD produits/commandes)
3. **Admin** → **Interface admin** (Gestion)
4. **Utilisateur** → **Interface client** (Achat)

## 🛡️ Sécurité

### Frontend
- Validation des formulaires
- Protection des routes
- Gestion des tokens JWT
- Sanitization des inputs

### Backend (Supabase)
- Row Level Security
- Validation des schémas
- Contraintes de base de données
- Politiques d'accès granulaires

## 📈 Évolutivité

### Ajouts possibles
1. **Paiements:** Intégration Stripe/ PayPal
2. **Notifications:** Email/SMS
3. **Analytics:** Google Analytics/Plausible
4. **CDN:** Optimisation des images
5. **Cache:** Redis pour les performances

### Optimisations
- **Lazy loading** des images
- **Code splitting** des routes
- **Compression** des assets
- **Cache** HTTP

## 🐛 Dépannage

### Problèmes courants
1. **"Supabase not configured"** - Vérifiez les variables .env
2. **"User not admin"** - Exécutez la requête SQL admin
3. **"Database error"** - Vérifiez les politiques RLS
4. **"Build failed"** - Vérifiez les dépendances

### Logs
- **Console navigateur:** Erreurs frontend
- **Supabase Logs:** Erreurs backend
- **Vite Logs:** Erreurs de build

## 📚 Ressources

- [Documentation Supabase](https://supabase.com/docs)
- [Documentation React](https://react.dev)
- [Documentation Tailwind](https://tailwindcss.com/docs)
- [Schéma SQL complet](supabase_schema.sql)

## 👥 Contribution

1. Fork le projet
2. Créez une branche feature
3. Committez vos changements
4. Push vers la branche
5. Créez une Pull Request

## 📄 Licence

Propriétaire - Usage commercial avec autorisation

---

**Dernière mise à jour:** 2024  
**Version:** 1.0.0  
**Statut:** Production Ready