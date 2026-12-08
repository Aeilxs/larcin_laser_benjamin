# Mission : Larcin Laser 💎

Tu dois traverser un musée sans toucher les lasers et partir avec le butin.
Observe bien le plateau : dès que tu bouges, les lasers disparaissent !

## Démarrage

Ouvre `index.html` avec Live Server. Le plateau, le personnage, les lasers et
la sortie sont déjà affichés. Les flèches appellent une fonction JavaScript,
mais le personnage ne bouge pas encore : c'est ta première mission !

Travaille dans `main.js`, dans les fonctions `move` et `start`.
Après chaque étape, sauvegarde et teste dans le navigateur.
Le code d'affichage est fourni ; tu n'as pas besoin de le réécrire.

## Comprendre le plateau

Le musée est un tableau de 6 lignes de 6 caractères.

- `.` : case vide
- `L` : laser
- `S` : sortie

Le personnage commence en (0, 0).

```text
          x →  0  1  2  3  4  5
      y
      ↓   0    P  .  L  .  .  .
          1    L  .  L  .  L  .
          2    .  .  .  .  L  .
          3    .  L  L  .  .  .
          4    .  .  .  L  .  L
          5    L  .  .  .  .  S
```

`P` représente le personnage sur ce dessin, mais sa position est enregistrée
séparément dans deux variables : `playerX` et `playerY`.

Par exemple, `level[0][2]` contient `L` : ligne 0, colonne 2.

## À toi de jouer

### 1 — Calculer un déplacement (TODO 1 et 3)

- [ ] Calcule la nouvelle position à partir de `dx` et `dy`.
- [ ] Modifie les deux variables du joueur.

Test : en appuyant sur droite, le joueur avance d'une case. En appuyant sur
bas, il descend d'une case. Pour l'instant, il peut sortir du plateau.
Recharge la page si ton personnage disparaît.

### 2 — Protéger les bords (TODO 2)

- [ ] Vérifie la nouvelle position avant de modifier celle du joueur.
- [ ] Si elle est en dehors du plateau, arrête la fonction avec `return`.

Test : impossible de sortir par les quatre côtés du plateau.

### 3 — Cacher les lasers (TODO 4)

- [ ] Modifie la variable `lasersVisible` après un déplacement valide.
- [ ] Affiche un message invitant le joueur à trouver son chemin.

Test : les lasers disparaissent au premier vrai déplacement, mais pas si
tu appuies sur une flèche qui te ferait sortir du plateau.

### 4 — Gagner ou perdre (TODO 5)

- [ ] Récupère le caractère de la case sur laquelle le joueur arrive.
- [ ] Si c'est un laser, affiche un message de défaite et révèle les lasers.
- [ ] Si c'est la sortie, affiche un message de victoire.
- [ ] Utilise `finished` pour bloquer les déplacements après une victoire ou
  une défaite. Où placer ce test pour qu'il soit toujours effectué en premier ?

Test : depuis le départ, droite puis droite doit provoquer une défaite.
Pour gagner, trouve un chemin jusqu'à la porte sans toucher de laser.

### 5 — Recommencer (TODO 6)

- [ ] Complète la fonction `start` pour réinitialiser toutes les variables.
- [ ] Remets le message de départ.

Le bouton appelle déjà cette fonction.

Test : après une victoire ou une défaite, le bouton doit remettre le
personnage en haut à gauche, afficher les lasers et permettre de rejouer.

## Boîte à outils JavaScript

```js
let score = 0;
score = score + 1;

if (score === 3) {
    console.log('Bravo !');
}
```

`=` affecte une valeur. `===` compare deux valeurs.
`||` signifie « ou », `&&` signifie « et ».

Pour changer un texte HTML, utilise par exemple :

```js
message.textContent = 'Ton message ici !';
```

## Bonus (si tu as le temps)

- [ ] Personnalise les couleurs, les emojis et les messages.
- [ ] Compte les déplacements.
- [ ] Invente un nouveau niveau de 6 × 6 et vérifie qu'il est possible de gagner.
- [ ] Ajoute plusieurs niveaux.
- [ ] Ajoute une clé pour ouvrir la sortie.
- [ ] Ajoute des téléporteurs.

Aucun bonus n'est obligatoire. Expérimente, casse des choses, recommence :
c'est ton jeu !
