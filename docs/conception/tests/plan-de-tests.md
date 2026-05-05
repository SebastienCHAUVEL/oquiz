# Plan de tests — API Oquiz

## 1. Périmètre

Tests automatisés sur l'API Oquiz (Node.js + Express + Prisma + PostgreSQL).
Hors périmètre : tests UI côté client Svelte (couverts par `vitest` côté `client/`).

## 2. Stratégie

| Niveau | Type | Outil | Localisation |
|--------|------|-------|--------------|
| Unitaire | Helpers et utilitaires purs | `node:test` | `src/lib/*.unit.test.ts` |
| Intégration | Endpoints HTTP avec BDD réelle | `node:test` + `axios` | `src/controllers/*.spec.test.ts` |
| Sécurité | Vulnérabilités OWASP ciblées | `node:test` + `axios` | `src/controllers/*.security.spec.test.ts` |
| Non-régression | Rejeu complet à chaque PR | GitHub Actions | `.github/workflows/pipeline-ci-api.yml` |

## 3. Environnement de test

- Conteneur Docker Postgres 18 dédié (port 5437, image `postgres:18`)
- Variables d'env isolées : `test/config/.env.test`
- Bootstrap : `prisma migrate deploy` avant la suite
- Isolation : `TRUNCATE TABLE ... RESTART IDENTITY CASCADE` avant chaque test
- Port serveur de test : 7357

## 4. Cas de tests par endpoint

### Authentification

| Endpoint | Cas testé | Résultat attendu | Statut |
|----------|-----------|------------------|--------|
| POST /auth/register | inscription nominale | 201 + user en BDD avec mot de passe hashé Argon2 | OK |
| POST /auth/register | mot de passe < 8 caractères | 422 | OK |
| POST /auth/register | mot de passe sans majuscule / chiffre / spécial | 422 | OK |
| POST /auth/register | email déjà utilisé | 409 | OK |
| POST /auth/register | password jamais retourné dans la réponse | data.password === undefined | OK |
| POST /auth/login | identifiants valides | 200 + accessToken + refreshToken + cookies httpOnly | OK |
| POST /auth/login | email inconnu | 401 (message générique) | OK |
| POST /auth/login | mauvais mot de passe | 401 (message générique identique) | OK |
| POST /auth/refresh | refresh token valide | 200 + nouvel accessToken | OK |
| POST /auth/refresh | refresh token expiré ou inconnu | 401 | OK |
| GET /auth/me | JWT valide | 200 + infos user (sans password) | OK |
| GET /auth/me | sans JWT | 401 | OK |
| POST /auth/logout | session active | 200 + cookies effacés | OK |

### Quizzes

| Endpoint | Cas testé | Résultat attendu | Statut |
|----------|-----------|------------------|--------|
| GET /api/quizzes | sans auth | 401 | OK |
| GET /api/quizzes | auth membre | 200 + liste | OK |
| GET /api/quizzes/recent | accès public | 200 + 5 quizzes max triés DESC sur published_at | OK |
| GET /api/quizzes/:id | id existant | 200 + détail | OK |
| GET /api/quizzes/:id | id inexistant | 404 | OK |
| POST /api/quizzes | rôle auteur | 201 | OK |
| POST /api/quizzes | rôle membre | 403 | OK |

### Levels (admin)

| Endpoint | Cas testé | Résultat attendu | Statut |
|----------|-----------|------------------|--------|
| GET /api/levels | accès admin | 200 + liste | OK |
| GET /api/levels/:id | rôle insuffisant | 403 | OK |
| DELETE /api/levels/:id | level rattaché à des questions | 409 | OK |
| DELETE /api/levels/:id | level libre | 204 | OK |

### Tags et Users

| Endpoint | Cas testé | Résultat attendu | Statut |
|----------|-----------|------------------|--------|
| GET /api/tags | accès public | 200 + liste hiérarchique | OK |
| GET /api/users | rôle admin | 200 | OK |
| GET /api/users | rôle membre | 403 | OK |

## 5. Tests de sécurité (OWASP)

| Vulnérabilité OWASP | Endpoint | Test |
|---------------------|----------|------|
| A03 Injection — SQLi classique | POST /auth/login | Payload `' OR '1'='1` → 401, pas de bypass |
| A03 Injection — UNION-based | POST /auth/login | Payload `UNION SELECT * FROM "user"` → 401 |
| A03 Injection — XSS stocké | POST /auth/register | `<script>` accepté tel quel, jamais exécuté côté serveur |
| A02 Cryptographic Failures | POST /auth/register | Mot de passe hashé Argon2 (`/^\$argon2/`) |
| A07 Authentication Failures | POST /auth/login | Même message d'erreur pour email inconnu et mot de passe faux |

Fichier : `src/controllers/auth.security.spec.test.ts`

## 6. Cycle d'exécution

| Quand | Quoi | Comment |
|-------|------|---------|
| Pendant le dev | Tests unitaires | `npm run test:unit:watch` |
| Avant un commit | Tests d'intégration | `npm run test:spec` |
| À chaque PR | Tous les tests + build | GitHub Actions (`pipeline-ci-api.yml`) |
| Avant merge sur master | Validation complète | Reviewer + CI verte |

## 7. Anomalies remontées par les tests

| Date | Symptôme | Cause | Correctif | Commit |
|------|----------|-------|-----------|--------|
| 2026-XX-XX | Test flaky sur `GET /api/quizzes/recent` | Tri implicite sur `published_at` avec timestamps identiques au seeding | Ajout d'un offset `+ i * 1000ms` dans le seeding de test | e036d5e |

## 8. Outils utilisés

- **Runner** : `node:test` (natif Node.js 24)
- **Assertions** : `node:assert`
- **Client HTTP** : `axios` (avec `validateStatus: () => true` pour lire les 4xx/5xx)
- **BDD éphémère** : Docker + `postgres:18`
- **Migrations** : Prisma
- **CI** : GitHub Actions

## 9. Documentation de référence

- OWASP Top 10 : https://owasp.org/www-project-top-ten/
- Prisma security best practices : https://www.prisma.io/docs/orm/prisma-client/queries/raw-database-access
- Node Test Runner : https://nodejs.org/api/test.html
