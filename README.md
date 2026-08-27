# HungerJob

Plateforme de mise en relation entreprises / candidats : publication d'offres d'emploi, gestion des profils, candidatures.

## Fonctionnalités

- **Authentification** : inscription / connexion par JWT, guard côté client sur les pages protégées
- **Offres d'emploi** : publication et consultation des annonces (`advertisements`)
- **Entreprises** : profil entreprise, tableau de bord dédié
- **Candidats** : profil, upload de documents (CV, photo)

## Stack

**Backend** — Node.js, Express 5, MySQL (mysql2), JWT (jsonwebtoken), bcrypt, Multer (upload de fichiers)
**Frontend** — HTML / CSS / JavaScript vanilla

## Structure

```
hungerjob/
├── client/              # Frontend (pages, composants, JS)
│   ├── page/            # login, signup, dashboard, profil, espace entreprise, admin
│   ├── components/
│   └── js/
└── hungerjob-api/       # Backend Express
    ├── controllers/     # advertisements, companies, information, people
    ├── middlewares/      # authentification JWT, upload de fichiers
    └── db/
```

## Lancement

### Backend

```bash
cd hungerjob-api
npm install
cp .env.example .env   # renseigner les identifiants MySQL et le secret JWT
npm run dev
```

### Frontend

Servir le dossier `client/` avec un serveur statique (ex. l'extension Live Server, port `5500` par défaut — c'est l'origine autorisée par le CORS de l'API).

## API

| Ressource | Base route |
|---|---|
| Offres d'emploi | `/api/advertisements` |
| Entreprises | `/api/companies` |
| Informations | `/api/information` |
| Candidats | `/api/people` |
