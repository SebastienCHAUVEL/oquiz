// Comment on test manuellement ce controlleur ? 

import { describe, it } from "node:test";

// --> en testant la route /api/users via un appel HTTP
//   --> manuellement : api.http / via Chrome / via Postman
//   --> programmatiquement : fetch


describe("[GET] /api/users", () => {
  it("should return the users from the database", async () => {
    // ARRANGE
    // --> rajouter des faux utilisateurs dans la BDD

    // ACT
    // --> faire l'appel fetch pour les récupérer

    // ASSERT
    // --> s'assurer que ce sont bien les utilisateurs qu'on a inséré
  });

  it("TEST 1", async () => {
    console.log("TEST 1");
  });

  it("TEST 2", async () => {
    console.log("TEST 2");
  });
});


// PROBLEME 1 : 
// pour pouvoir faire l'appel fetch, il faut que le serveur tourne
// avant de faire "npm run test:spec", il faut donc manuellement lancer un serveur `npm run dev`
// -> deux commandes à faire -> pénible
// SOLUTION : 
// - avant de lancer les tests, on fait en sorte que le SETUP des tests lance un serveur HTTP de TEST (par ex : 7357)
// - une fois tous les tests terminé, on éteint ce serveur

// PROBLEME 2 : 
// si on ajoute nos utilisateurs dans notre BDD de développement, les tests vont dépendre de notre seeding
// on ne pourra pas lancer les tests deux fois, sans faire planter les tests (car on cumule l'état précédent avec le nouvel état)
// SOLUTION : 
// - plutôt que d'écrire dans la BDD DE DEV (oquiz/oquiz/oquiz), on va écrire dans une BDD DE TEST (oquiztest/oquiztest/oquiztest)
// - on videra le contenu de cette BDD entre chaque test, histoire que chaque test soit indépendant des autres

// OBJECTIF : 
// - AVANT les tests
//   - lancer un serveur HTTP 7357  --> app.listen()
//   - créer une BDD oquiztest      --> on lancera un conteneur Postgres !
//   - avec nos tables              --> lancer migrations

// - ENTRE chaque test
//   - vider les données de la BDD oquiztest    --> commande SQL 


// - APRES les tests
//   - éteindre le serveur            --> server.close()
//   - supprimer la BDD oquiztest     --> éteindre le conteneur Postgres !

