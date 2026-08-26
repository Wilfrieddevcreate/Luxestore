<p align="center">
  <img src="public/logo.svg" width="80" height="80" alt="LuxeStore" />
</p>

<h1 align="center">LuxeStore</h1>

<p align="center">
  <strong>Plateforme e-commerce premium avec paiement en ligne, dashboard admin et système d'avis.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue?style=flat-square" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Prisma-7-2D3748?style=flat-square" alt="Prisma" />
  <img src="https://img.shields.io/badge/Stripe-Paiement-635BFF?style=flat-square" alt="Stripe" />
  <img src="https://img.shields.io/badge/Kkiapay-MoMo-FF6B00?style=flat-square" alt="Kkiapay" />
</p>

---

## Aperçu

LuxeStore est une application e-commerce complète construite pour le marché africain et international. Elle intègre des moyens de paiement locaux (MTN Mobile Money, Moov Money via Kkiapay) en plus des paiements par carte bancaire (Stripe), un dashboard d'administration complet, un système d'avis clients, une newsletter automatisée et un référencement SEO optimisé.

---

## Stack technique

| Technologie | Rôle |
|-------------|------|
| **Next.js 16** | Framework React, App Router, SSR/SSG |
| **TypeScript** | Typage statique |
| **Tailwind CSS 4** | Styles utilitaires, dark mode |
| **Framer Motion** | Animations et transitions |
| **Prisma ORM** | Accès base de données |
| **SQLite** | Base de données locale |
| **Stripe** | Paiement carte bancaire |
| **Kkiapay** | Paiement Mobile Money (MTN, Moov) |
| **Nodemailer** | Envoi d'emails SMTP |
| **jose + bcryptjs** | Authentification JWT + hash |

---

## Installation

### Prérequis

- **Node.js** 20+ installé
- **npm** ou **pnpm**
- Un compte [Stripe](https://stripe.com) (optionnel, mode démo disponible)
- Un compte [Kkiapay](https://kkiapay.me) (optionnel, mode démo disponible)

### Étapes

```bash
# Cloner le projet
git clone <url-du-repo>
cd ecommerce

# Installer les dépendances
npm install

# Configurer l'environnement
cp .env.example .env
# Ouvrir .env et remplir les valeurs (voir section Configuration)

# Initialiser la base de données
npx prisma generate
npx prisma migrate dev
npx prisma db seed

# Lancer le serveur de développement
npm run dev
```

Le site est accessible sur **http://localhost:3000**.

---

## Configuration

Toutes les variables d'environnement sont documentées dans `.env.example`.

### Variables obligatoires

| Variable | Description | Exemple |
|----------|-------------|---------|
| `DATABASE_URL` | Chemin vers la base SQLite | `file:./dev.db` |
| `JWT_SECRET` | Clé secrète pour les tokens JWT (min 32 chars) | `openssl rand -base64 32` |
| `NEXT_PUBLIC_APP_URL` | URL publique du site | `https://luxestore.com` |

### Paiement — Stripe (carte bancaire)

| Variable | Description |
|----------|-------------|
| `STRIPE_SECRET_KEY` | Clé secrète (`sk_test_...` ou `sk_live_...`) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Clé publique (`pk_test_...` ou `pk_live_...`) |

Obtenir les clés : [dashboard.stripe.com/apikeys](https://dashboard.stripe.com/test/apikeys)

### Paiement — Kkiapay (Mobile Money)

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_KKIAPAY_PUBLIC_KEY` | Clé publique API |
| `NEXT_PUBLIC_KKIAPAY_SANDBOX` | `true` (test) ou `false` (production) |
| `KKIAPAY_PRIVATE_KEY` | Clé privée pour vérification |
| `KKIAPAY_SECRET` | Secret API |

Obtenir les clés : [app.kkiapay.me](https://app.kkiapay.me) > Développeurs > API Keys

### Emails (SMTP)

| Variable | Description |
|----------|-------------|
| `SMTP_HOST` | Serveur SMTP (`smtp.gmail.com`) |
| `SMTP_PORT` | Port (`587`) |
| `SMTP_USER` | Adresse email |
| `SMTP_PASS` | Mot de passe application |
| `SMTP_FROM` | Expéditeur affiché |

Pour Gmail : activer les [mots de passe d'application](https://myaccount.google.com/apppasswords).

> **Note :** Si les clés Stripe/Kkiapay ne sont pas configurées, le site fonctionne en **mode démo** — les commandes sont simulées sans vrai paiement.

---

## Comptes de test

| Rôle | Email | Mot de passe |
|------|-------|-------------|
| Utilisateur | `demo@luxestore.com` | `password123` |
| Administrateur | `admin@luxestore.com` | `password123` |

### Codes promo

| Code | Réduction |
|------|-----------|
| `LUXE20` | -20% |
| `WELCOME10` | -10% |
| `VIP30` | -30% |

### Carte de test Stripe

```
Numéro : 4242 4242 4242 4242
Expiration : n'importe quelle date future
CVC : n'importe quel chiffre
```

---

## Fonctionnalités

### Boutique publique

- **Catalogue** — 56 produits, pagination 30/page, filtres par catégorie, recherche texte, tri (prix, nom, date)
- **Recherche globale** — Raccourci `Ctrl+K` / `Cmd+K`, résultats instantanés avec navigation clavier
- **Fiche produit** — Image, description, prix, stock, produits similaires
- **Avis clients** — Notes 1-5 étoiles + commentaires, moyenne calculée en temps réel
- **Favoris** — Sauvegarde de produits (nécessite un compte)
- **Panier** — Gestion des quantités, persisté en localStorage
- **Dark/Light mode** — Toggle dans le header, transition fluide

### Paiement

- **Stripe** — Carte bancaire internationale (Visa, Mastercard, etc.)
- **Kkiapay** — Mobile Money local (MTN MoMo, Moov Money) avec conversion EUR → XOF
- **Mode démo** — Simulation complète sans paiement réel
- **Codes promo** — Validation en temps réel avec pourcentage de réduction
- **Validation stock** — Vérification côté serveur avant chaque commande
- **Email de confirmation** — Envoyé automatiquement après chaque commande

### Compte utilisateur

- **Inscription / Connexion** — Authentification JWT avec cookies HttpOnly
- **Page Mon Compte** — Profil, onglets Favoris et Commandes
- **Historique** — Détails de chaque commande avec produits commandés

### Dashboard Admin (`/admin`)

- **Tableau de bord** — CA, nombre de commandes, produits, utilisateurs + dernières commandes + actions rapides
- **Gestion produits** — Créer, modifier, supprimer, marquer en vedette
- **Commandes** — Liste avec client, montant, statut, adresse, date
- **Utilisateurs** — Liste avec rôle, nombre de commandes, date d'inscription
- **Export CSV** — Téléchargement de toutes les commandes au format CSV
- **Mode maintenance** — Activation/désactivation avec message personnalisé
- **Paramètres** — Page dédiée pour la configuration

### Newsletter

- **Inscription** — Formulaire dans le footer
- **Email de bienvenue** — Envoyé automatiquement à l'inscription
- **Notification produits** — Email envoyé à tous les abonnés quand un produit est ajouté
- **Désabonnement** — Lien dans chaque email

### SEO

- **Metadata** — Titre et description uniques par page
- **Open Graph + Twitter Cards** — Pour le partage sur les réseaux sociaux
- **Schema.org** — JSON-LD `Product` sur chaque fiche produit, `WebSite` sur l'accueil
- **Sitemap XML** — Dynamique, inclut toutes les pages et produits
- **robots.txt** — Configuré pour bloquer `/admin` et `/api`

### Pages légales

- **Politique de confidentialité** — 8 sections (collecte, utilisation, sécurité, cookies, droits...)
- **Conditions générales de vente** — 12 articles (commande, paiement, livraison, retour, garantie...)

---

## Structure du projet

```
app/
  (store)/              # Pages publiques (avec Navbar + Footer)
    page.tsx            # Accueil
    shop/               # Boutique avec pagination
    product/[id]/       # Fiche produit + avis
    cart/               # Panier
    checkout/           # Paiement (Stripe, Kkiapay, démo)
    account/            # Mon compte (favoris, commandes)
    auth/               # Connexion / Inscription
    about/              # À propos
    contact/            # Contact
  admin/                # Dashboard admin (layout séparé)
    products/           # CRUD produits
    orders/             # Liste commandes
    users/              # Liste utilisateurs
    settings/           # Maintenance + export CSV
  api/                  # Routes API
    products/           # GET produits (paginé)
    checkout/           # POST paiement (Stripe, Kkiapay, démo)
    reviews/            # GET/POST avis
    favorites/          # GET/POST favoris
    auth/               # Login, Register, Me
    newsletter/         # Subscribe, Unsubscribe
    admin/              # Stats, CRUD, Export, Settings
  not-found.tsx         # Page 404 personnalisée
  sitemap.ts            # Sitemap XML dynamique
components/             # Composants réutilisables
hooks/                  # useCart, useFavorites, useToast
lib/                    # db, auth, stripe, email, utils
prisma/                 # Schéma, migrations, seed
public/                 # Logo SVG, favicon, robots.txt
```

---

## Déploiement

### Option 1 — VPS (recommandé)

```bash
# Sur le serveur
git clone <repo>
cd ecommerce
cp .env.example .env
# Configurer .env avec les valeurs de production

npm install
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run build
npm start
```

Utiliser **PM2** pour garder le processus en vie :

```bash
npm install -g pm2
pm2 start npm --name "luxestore" -- start
pm2 save
pm2 startup
```

### Option 2 — Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t luxestore .
docker run -p 3000:3000 --env-file .env -v ./data:/app/prisma luxestore
```

### Option 3 — Vercel

> SQLite n'est pas compatible avec les environnements serverless. Pour déployer sur Vercel, il faudra migrer vers PostgreSQL (Neon, Supabase) ou Turso (SQLite cloud).

---

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement (port 3000) |
| `npm run build` | Build de production |
| `npm start` | Lancer le serveur de production |
| `npm run lint` | Vérification ESLint |
| `npx prisma studio` | Interface visuelle de la base de données |
| `npx prisma db seed` | Remplir la base avec les données de test |
| `npx prisma migrate dev` | Appliquer les migrations en développement |
| `npx prisma migrate deploy` | Appliquer les migrations en production |

---

## Licence

Ce projet est privé. Tous droits réservés.
