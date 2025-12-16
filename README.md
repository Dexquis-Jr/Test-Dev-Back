# API de gestion des utilisateurs et des transactions

## Présentation du projet

Concevoir une API REST permettant :



- La création d’un utilisateur (nom, email, téléphone)

- La création d’une transaction (montant, statut, date)

- La consultation de la liste des transactions

L’API est conçue selon les **bonnes pratiques professionnelles** :

* architecture modulaire
* séparation Controller / Service / Module
* validation stricte des données
* documentation Swagger
* gestion transactionnelle via Prisma

---

## Technologies utilisées


- Node.js
- NestJS (framework backend)
- TypeScript
- Prisma ORM
- Prisma ORM
- MongoDB
- Swagger (OpenAPI)
- class-validator / class-transformer

---

## Architecture du projet

```bash
src/
├── app.module.ts
├── main.ts
│
├── prisma/
│   ├── prisma.service.ts
│   └── schema.prisma
│
├── user/
│   ├── user.controller.ts
│   ├── user.service.ts
│   ├── user.module.ts
│   └── dto/
│       └── create-user.dto.ts
│
├── transaction/
│   ├── transaction.controller.ts
│   ├── transaction.service.ts
│   ├── transaction.module.ts
│   └── dto/
│       └── create-transaction.dto.ts
```

---

## Rôles des composants

### Controller

- Reçoit les requêtes HTTP
- Valide les entrées
- Appelle les services
- Retourne les réponses

### Service

- Contient la logique métier
- Gère les règles de gestion
- Communique avec la base de données
- Gère les transactions Prisma


## Base de données

### Prisma + MongoDB

- Prisma est utilisé comme ORM
- MongoDB doit être lancé en **Replica Set** (obligatoire pour les transactions)

Exemple de modèle :

```prisma
model User {
  id           String        @id @default(auto()) @map("_id") @db.ObjectId
  nom          String?
  email        String
  phone        String        @unique
  montantTotal  Int       @default(0)
  transactions transaction[]
}

model transaction {
  id      String   @id @default(auto()) @map("_id") @db.ObjectId
  montant Int
  type    Typetransaction
  status    TransactionStatus @default(ENCOURS)
  date    DateTime @default(now())
  userId  String   @db.ObjectId

  user    User     @relation(fields: [userId], references: [id])
}

enum Typetransaction {
  EN_COURS
  CREDIT
  DEBIT
}

enum TransactionStatus {
  ENCOURS
  ECHEC
  SUCCESS

}

```

---

## Validation des données

Une validation globale est activée dans `main.ts` :

```ts
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
);
```

---

##  Gestion des transactions

Chaque transaction financière :

1. Vérifie l’existence de l’utilisateur
2. Vérifie le solde (pour un DEBIT)
3. Calcule le nouveau solde
4. Exécute une **transaction Prisma atomique** :

   - mise à jour du solde
   - création de la transaction

Cela garantit la **cohérence des données**.

---

## Documentation de l’API (Swagger)

La documentation est générée automatiquement avec Swagger.

### Accès

```text
http://localhost:3000/api
```

Swagger permet :

- de visualiser toutes les routes
- de tester l’API directement
- de voir les DTO et paramètres

---

## Principales routes

###  Créer un utilisateur

```
POST /users
```

Body :

```json
{
  "nom": "Jean Dupont"
}
```

---

### Effectuer une transaction

```
POST /transactions/:userId
```

Body :

```json
{
  "montant": 5000,
  "type": "CREDIT"
}
```

---

### Lister les transactions d’un utilisateur

```
GET /transactions/:userId
```

---


##  Lancer le projet

### 1. Installer les dépendances

```bash
npm install
```

### 2. Configurer l’environnement

Créer un fichier `.env` :

```env
DATABASE_URL="mongodb://localhost:27017/nom_db?replicaSet=rs0"
PORT=3000
```

### 3. Générer Prisma

```bash
npx prisma generate
```

```bash
npx prisma db push
```

### 4. Lancer le serveur

```bash
npm run start:dev
```
//   @ApiParam({ name: 'userId', description: 'ID de l’utilisateur' })