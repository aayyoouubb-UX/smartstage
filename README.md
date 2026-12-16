# SmartStage

Auteur : Ayoub Hennour

## Prérequis
Node.js 22 LTS, pnpm 10, XAMPP (MySQL).

## Remarques
- Le fichier `.env` n'est pas publié : créez-le à partir de `backend/.env.example`.
- Adaptez `DATABASE_URL` si MySQL utilise un mot de passe ou un autre port.
- La base est locale : après la migration, insérez les données de `database/donnees.sql`.

## Base de données
1. Démarrer Apache et MySQL dans XAMPP.
2. Dans phpMyAdmin, créer la base vide `smartstage` (aucune table).

## Backend (terminal 1)
    cd backend
    cp .env.example .env      
    pnpm install
    pnpm prisma migrate dev --name init
    pnpm start:dev

Puis insérer les données de `database/donnees.sql` dans phpMyAdmin.


## Frontend (terminal 2)
    cd frontend
    pnpm install
    pnpm dev

Application : http://localhost:5173. API : http://localhost:3000/stages.

## Architecture
```mermaid
flowchart LR
  R[React] -->|HTTP| C[StagesController] --> S[StagesService] --> P[Prisma] --> M[(MySQL)]
  M -.->|JSON via NestJS| R
```

## Tests de l’API (Thunder Client ou Postman)
| Méthode | Route | Attendu |
|---|---|---|
| GET | /stages | 200, liste |
| GET | /stages/1 | 200, détails |
| GET | /stages/9999 | 404 |
| GET | /stages/abc | 400 |
| GET | /stages/ville/Rabat | 200, offres de Rabat |
| POST | /stages | 201 |
| PATCH | /stages/1 | 200 |
| DELETE | /stages/1 | 200 |

Corps JSON pour POST :

    {"titre":"Stage DevOps","entreprise":"CloudCo","ville":"Fès","domaine":"DevOps","duree":"3 mois","description":"Automatisation des déploiements."}

## Captures
![Liste](captures/liste.png)
![Détails](captures/détails.png)
![Formulaire](captures/formulaire.png)
![Filtre](captures/filtre.png)
![Base](captures/base.png)
