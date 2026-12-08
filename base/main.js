// . = vide, L = laser, S = sortie
// Chaque chaîne représente une ligne du musée.
const level = [
    '..L...',
    'L.L.L.',
    '....L.',
    '.LL...',
    '...L.L',
    'L....S'
];

let playerX = 0;
let playerY = 0;
let lasersVisible = true;
let finished = false;

const board = document.getElementById('board');
const message = document.getElementById('message');
const restart = document.getElementById('restart');

// ===== TA MISSION : complète move et start =====

function move(dx, dy) {
    // TODO 1 : calculer la prochaine position.
    // Exemple : const x = playerX + dx;

    // TODO 2 : vérifier les limites du plateau avant de déplacer le joueur.
    // x et y doivent rester entre 0 et 5.
    // return permet de quitter la fonction.

    // TODO 3 : modifier playerX et playerY.

    // TODO 4 : cacher les lasers après un déplacement valide
    // et modifier le texte de message.

    // TODO 5 : lire la case atteinte (level[y][x]).
    // Si c'est un laser, perdre et révéler les lasers.
    // Si c'est la sortie, gagner.
    // Utilise finished pour bloquer les déplacements après la fin.

    draw();
}

function start() {
    // TODO 6 : remettre les variables dans leur état initial
    // et afficher le message de départ.

    draw();
}

// ===== CODE FOURNI : affichage et événements =====

function draw() {
    board.innerHTML = '';
    board.style.gridTemplateColumns = `repeat(${level[0].length}, 1fr)`;

    // On parcourt chaque ligne, puis chaque colonne.
    for (let y = 0; y < level.length; y++) {
        for (let x = 0; x < level[y].length; x++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            const tile = level[y][x];

            if (tile === 'L' && lasersVisible) {
                cell.classList.add('laser');
                cell.textContent = '━';
            }
            if (tile === 'S') {
                cell.classList.add('exit');
                cell.textContent = '🚪';
            }
            if (x === playerX && y === playerY) {
                cell.classList.add('player');
                cell.textContent = '🕵️';
            }

            board.appendChild(cell);
        }
    }
}

document.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowUp') {
        event.preventDefault();
        move(0, -1);
    }
    if (event.key === 'ArrowDown') {
        event.preventDefault();
        move(0, 1);
    }
    if (event.key === 'ArrowLeft') {
        event.preventDefault();
        move(-1, 0);
    }
    if (event.key === 'ArrowRight') {
        event.preventDefault();
        move(1, 0);
    }
});

restart.addEventListener('click', start);

message.textContent = 'Mémorise les lasers, puis programme ton déplacement !';
draw();
