# 🚀 API REST Node.js + Express + MongoDB + JWT

API REST moderne et sécurisée avec authentification JWT, gestion des rôles utilisateurs et base de données MongoDB.

[
[
[
[
[

## 📋 Table des matières

- [Fonctionnalités](#-fonctionnalit%C3%A9s)
- [Technologies](#-technologies)
- [Prérequis](#-pr%C3%A9requis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Utilisation](#-utilisation)
- [API Endpoints](#-api-endpoints)
- [Structure du projet](#-structure-du-projet)
- [Sécurité](#-s%C3%A9curit%C3%A9)
- [Déploiement](#-d%C3%A9ploiement)
- [Contribution](#-contribution)
- [Licence](#-licence)


## ✨ Fonctionnalités

- ✅ **Authentification JWT** - Connexion sécurisée avec tokens
- ✅ **Gestion des rôles** - System RBAC (User, Moderator, Admin)
- ✅ **Validation des données** - Avec Zod pour la sécurité des types
- ✅ **Hashing des mots de passe** - BCrypt avec salt factor 12
- ✅ **Base de données MongoDB** - ODM Mongoose
- ✅ **TypeScript** - Type-safety complète
- ✅ **ES Modules** - Syntaxe moderne import/export
- ✅ **Architecture modulaire** - MVC pattern
- ✅ **Gestion d'erreurs** - Centralisée et détaillée
- ✅ **CORS \& Helmet** - Sécurité renforcée


## 🛠️ Technologies

### Backend

- **Node.js** 22.x - Runtime JavaScript
- **Express** 5.x - Framework web
- **TypeScript** 5.x - Typage statique
- **MongoDB** 8.x - Base de données NoSQL
- **Mongoose** 8.x - ODM pour MongoDB


### Sécurité

- **jsonwebtoken** - Gestion JWT
- **bcryptjs** - Hashing des mots de passe
- **Zod** - Validation des schémas
- **Helmet** - Sécurisation des headers HTTP
- **CORS** - Cross-Origin Resource Sharing


### Développement

- **tsx** - Exécution TypeScript
- **nodemon** - Hot reload
- **Docker** - Conteneurisation


## 📦 Prérequis

- **Node.js** >= 22.0.0
- **Docker \& Docker Compose** (pour MongoDB)
- **npm** ou **yarn**


## 🚀 Installation

### 1. Cloner le repository

```bash
git clone https://github.com/votre-username/modern-api-rest.git
cd modern-api-rest
```


### 2. Installer les dépendances

```bash
npm install
```


### 3. Configurer les variables d'environnement

Créer un fichier `.env` à la racine :

```env
NODE_ENV=development
PORT=8080
MONGODB_URI=mongodb://admin:password123@localhost:27017/modern-api?authSource=admin
JWT_SECRET=votre_secret_jwt_tres_securise_minimum_32_caracteres
JWT_EXPIRES_IN=24h
CORS_ORIGIN=http://localhost:3000
```

⚠️ **Important** : Changez le `JWT_SECRET` en production !

### 4. Démarrer MongoDB avec Docker

```bash
docker-compose up -d
```


### 5. Lancer l'application

```bash
# Mode développement
npm run dev

# Build pour production
npm run build
npm start
```

L'API sera accessible sur `http://localhost:8080`

## ⚙️ Configuration

### Structure de .env

| Variable | Description | Exemple |
| :-- | :-- | :-- |
| `NODE_ENV` | Environnement | `development` \| `production` |
| `PORT` | Port du serveur | `8080` |
| `MONGODB_URI` | URI de connexion MongoDB | `mongodb://...` |
| `JWT_SECRET` | Secret pour signer les JWT | Min 32 caractères |
| `JWT_EXPIRES_IN` | Durée de validité du token | `24h`, `7d`, `3600` |
| `CORS_ORIGIN` | Origine autorisée | `http://localhost:3000` |

### MongoDB avec Docker Compose

Le fichier `docker-compose.yml` inclut :

- **MongoDB** sur le port `27017`
- **Mongo Express** (GUI) sur le port `8081`

Accès à Mongo Express : http://localhost:8081

## 🎯 Utilisation

### 1. Créer un compte

```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```


### 2. Se connecter

```bash
curl -X POST http://localhost:8080/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "SecurePass123"
  }'
```

Réponse :

```json
{
  "status": "success",
  "data": {
    "user": { ... },
    "accessToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```


### 3. Accéder aux routes protégées

```bash
curl http://localhost:8080/api/auth/me \
  -H "x-access-token: votre_token"
```


## 📡 API Endpoints

### Authentification

| Méthode | Endpoint | Description | Auth |
| :-- | :-- | :-- | :-- |
| `POST` | `/api/auth/signup` | Créer un compte | ❌ |
| `POST` | `/api/auth/signin` | Se connecter | ❌ |
| `GET` | `/api/auth/me` | Profil utilisateur | ✅ |

### Routes de test

| Méthode | Endpoint | Description | Auth | Rôle |
| :-- | :-- | :-- | :-- | :-- |
| `GET` | `/api/test/public` | Contenu public | ❌ | - |
| `GET` | `/api/test/user` | Contenu utilisateur | ✅ | Any |
| `GET` | `/api/test/moderator` | Contenu modérateur | ✅ | Moderator/Admin |
| `GET` | `/api/test/admin` | Contenu admin | ✅ | Admin |

### Exemples de requêtes

#### Inscription

```http
POST /api/auth/signup
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "roles": ["user"]
}
```


#### Connexion

```http
POST /api/auth/signin
Content-Type: application/json

{
  "username": "johndoe",
  "password": "SecurePass123"
}
```


#### Mon profil

```http
GET /api/auth/me
x-access-token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```


## 📁 Structure du projet

```
modern-api-rest/
├── src/
│   ├── config/
│   │   ├── database.ts           # Configuration MongoDB
│   │   └── environment.ts        # Variables d'environnement
│   ├── models/
│   │   ├── User.ts              # Modèle utilisateur
│   │   └── Role.ts              # Modèle rôle
│   ├── middlewares/
│   │   ├── auth.middleware.ts   # Vérification JWT
│   │   ├── validation.middleware.ts  # Validation Zod
│   │   └── error.middleware.ts  # Gestion erreurs
│   ├── controllers/
│   │   └── auth.controller.ts   # Logique authentification
│   ├── routes/
│   │   ├── auth.routes.ts       # Routes auth
│   │   └── user.routes.ts       # Routes test
│   ├── schemas/
│   │   └── auth.schema.ts       # Schémas Zod
│   ├── utils/
│   │   └── jwt.utils.ts         # Utilitaires JWT
│   ├── app.ts                   # Config Express
│   └── server.ts                # Point d'entrée
├── .env
├── .env.example
├── .gitignore
├── docker-compose.yml
├── package.json
├── tsconfig.json
└── README.md
```


## 🔐 Sécurité

### Mots de passe

- Hachés avec **bcrypt** (cost factor 12)
- Jamais stockés en clair
- Validation stricte (8 chars min, majuscule + minuscule + chiffre)


### JWT

- Algorithme **HS256**
- Expiration configurable (défaut: 24h)
- Secret de 32+ caractères
- Vérifié sur chaque requête protégée


### Validation

- Toutes les entrées validées avec **Zod**
- Protection contre les injections
- Messages d'erreur sécurisés


### Headers HTTP

- **Helmet.js** pour sécuriser les headers
- **CORS** configuré
- Rate limiting recommandé en production


## 🐳 Commandes Docker

```bash
# Démarrer MongoDB
docker-compose up -d

# Voir les logs
docker-compose logs -f mongodb

# Arrêter
docker-compose down

# Arrêter et supprimer les données
docker-compose down -v

# Shell MongoDB
docker exec -it modern-api-mongodb mongosh -u admin -p password123
```


## 💻 Scripts disponibles

```bash
# Développement
npm run dev

# Build
npm run build

# Production
npm start

# Tests (à implémenter)
npm test

# Linter (à implémenter)
npm run lint
```


## 🚢 Déploiement

### Options recommandées

1. **Railway** - https://railway.app
2. **Render** - https://render.com
3. **Vercel** - https://vercel.com
4. **Heroku** - https://heroku.com

### MongoDB en production

Utiliser **MongoDB Atlas** (gratuit jusqu'à 512MB) :

1. Créer un compte sur https://www.mongodb.com/cloud/atlas
2. Créer un cluster gratuit (M0)
3. Configurer l'accès réseau
4. Obtenir la connection string
5. Mettre à jour `MONGODB_URI` dans les variables d'environnement

## 🧪 Tests

```bash
# À venir
npm test
```


## 📝 Todo

- [ ] Ajouter les tests unitaires (Jest/Vitest)
- [ ] Implémenter le refresh token
- [ ] Ajouter la pagination
- [ ] Documentation Swagger/OpenAPI
- [ ] Rate limiting
- [ ] Logging avec Winston
- [ ] Reset password par email
- [ ] Vérification email
- [ ] CI/CD avec GitHub Actions


## 🤝 Contribution

Les contributions sont les bienvenues !

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changes (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 👤 Auteur

**Votre Nom**

- GitHub: [@votre-username](https://github.com/votre-username)
- LinkedIn: [Votre Profil](https://linkedin.com/in/votre-profil)


## 🙏 Remerciements

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)
- [TypeScript](https://www.typescriptlang.org/)

***

**⭐ Si ce projet vous a aidé, n'hésitez pas à lui donner une étoile !**

***

Créez aussi un fichier `.env.example` pour le repository :

```env
NODE_ENV=development
PORT=8080
MONGODB_URI=mongodb://admin:password123@localhost:27017/modern-api?authSource=admin
JWT_SECRET=changez_ce_secret_en_production_minimum_32_caracteres
JWT_EXPIRES_IN=24h
CORS_ORIGIN=http://localhost:3000
```

Et un `.gitignore` :

```gitignore
# Dependencies
node_modules/
package-lock.json
yarn.lock

# Environment
.env
.env.local
.env.*.local

# Build
dist/
build/

# Logs
logs/
*.log
npm-debug.log*

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo

# Docker
docker-compose.override.yml
```

