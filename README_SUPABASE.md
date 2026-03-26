# Configuration Supabase pour l'Admin E-Shop

## 🚀 Étapes de configuration

### 1. Créer un projet Supabase
1. Allez sur [supabase.com](https://supabase.com) et créez un compte
2. Créez un nouveau projet
3. Notez votre **URL du projet** et **clé API anonyme**

### 2. Configurer les variables d'environnement
Créez un fichier `.env` à la racine du projet avec :

```env
VITE_SUPABASE_URL=https://votre-id-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-cle-api-anonyme
```

### 3. Initialiser la base de données
1. Allez dans l'éditeur SQL de votre projet Supabase
2. Copiez-collez le contenu de `supabase_schema.sql`
3. Exécutez le script SQL

### 4. Configurer l'authentification
1. Allez dans **Authentication** → **Providers**
2. Activez **Email** provider
3. Configurez les paramètres SMTP si nécessaire

### 5. Créer un utilisateur admin
1. Allez dans **Authentication** → **Users**
2. Cliquez sur **"Invite User"**
3. Entrez l'email: `admin@admin.com`
4. L'utilisateur recevra un email d'invitation
5. Connectez-vous avec `admin@admin.com` / mot de passe défini

### 6. Activer les droits admin
Exécutez cette requête SQL dans l'éditeur SQL :

```sql
UPDATE user_profiles 
SET is_admin = true 
WHERE email = 'admin@admin.com';
```

## 🔐 Informations de connexion par défaut

- **Email admin:** `admin@admin.com`
- **Mot de passe:** `admin123` (à changer après la première connexion)

## 📊 Structure de la base de données

### Tables principales:
1. **products** - Catalogue des produits
2. **orders** - Commandes clients
3. **order_items** - Articles des commandes
4. **user_profiles** - Profils utilisateurs (extension de auth.users)

### Politiques de sécurité (RLS):
- Les produits sont visibles par tous
- Seuls les admins peuvent créer/modifier/supprimer des produits
- Les utilisateurs voient seulement leurs commandes
- Les admins voient toutes les commandes

## 🛠️ Fonctionnalités de l'admin

### Tableau de bord:
- ✅ Statistiques en temps réel
- ✅ Gestion complète des produits
- ✅ Vue des commandes récentes
- ✅ Modification du statut des commandes

### Gestion des produits:
- ✅ Ajouter de nouveaux produits
- ✅ Modifier les produits existants
- ✅ Supprimer des produits
- ✅ Gérer les stocks
- ✅ Marquer comme "en vedette"

### Authentification:
- ✅ Connexion sécurisée avec Supabase Auth
- ✅ Protection des routes admin
- ✅ Déconnexion sécurisée
- ✅ Vérification des droits admin

## 🔧 Dépannage

### Problème: "Supabase URL or Anon Key is missing"
**Solution:** Vérifiez que votre fichier `.env` contient bien les variables.

### Problème: "User is not admin"
**Solution:** Exécutez la requête SQL pour mettre à jour le profil utilisateur.

### Problème: "Cannot create product"
**Solution:** Vérifiez que l'utilisateur est connecté avec un compte admin.

### Problème: "Database tables not found"
**Solution:** Exécutez à nouveau le script SQL `supabase_schema.sql`.

## 📱 Accès à l'admin

1. Lancez l'application: `npm run dev`
2. Allez sur: `http://localhost:5173`
3. Cliquez sur l'icône **"Admin"** dans le header
4. Connectez-vous avec les identifiants admin

## 🔒 Sécurité recommandée

1. **Changer le mot de passe admin** après la première connexion
2. **Utiliser HTTPS** en production
3. **Configurer CORS** dans les paramètres Supabase
4. **Limiter les adresses IP** autorisées si nécessaire
5. **Activer 2FA** pour les comptes admin

## 📈 Prochaines étapes

1. **Intégrer les paiements** avec Stripe
2. **Ajouter des rapports** détaillés
3. **Configurer les notifications** email
4. **Ajouter la gestion des utilisateurs**
5. **Implémenter l'upload d'images**

---

**Note:** Ce système utilise Supabase comme backend complet (base de données + authentification). Toutes les données sont sécurisées avec Row Level Security (RLS).