// . = vide, L = laser, S = sortie, K = clé, T = téléporteur
const levels = [
    [
        '..L...',
        'L.L.L.',
        '....L.',
        '.LL...',
        '...L.L',
        'L....S'
    ],
    [
        '..L..K',
        'L.L.L.',
        '......',
        '.LL.L.',
        '...L..',
        'L....S'
    ],
    [
        '..LT..',
        'L...L.',
        '..L...',
        '..LLL.',
        '..L.K.',
        'L.LT.S'
    ]
];

let levelNumber = 0;
let playerX = 0;
let playerY = 0;
let lasersVisible = true;
let hasKey = false;
let finished = false;
let won = false;

const board = document.querySelector('#board');
const message = document.querySelector('#message');
const restart = document.querySelector('#restart');

function draw() {
    const level = levels[levelNumber];
    board.innerHTML = '';
    board.style.gridTemplateColumns = `repeat(${level[0].length}, 1fr)`;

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
            if (tile === 'K' && !hasKey) {
                cell.classList.add('key');
                cell.textContent = '🔑';
            }
            if (tile === 'T') {
                cell.textContent = '🌀';
            }
            if (x === playerX && y === playerY) {
                cell.classList.add('player');
                cell.textContent = '🕵️';
            }
            board.appendChild(cell);
        }
    }
}

function start() {
    playerX = 0;
    playerY = 0;
    lasersVisible = true;
    hasKey = false;
    finished = false;
    won = false;
    restart.textContent = 'Recommencer';
    message.textContent = `Niveau ${levelNumber + 1} — Mémorise les lasers !`;
    draw();
}

function move(dx, dy) {
    if (finished) return;
    const level = levels[levelNumber];
    const x = playerX + dx;
    const y = playerY + dy;
    if (x < 0 || y < 0 || y >= level.length || x >= level[0].length) return;

    playerX = x;
    playerY = y;
    lasersVisible = false;
    message.textContent = 'Trouve ton chemin !';
    const tile = level[y][x];

    if (tile === 'L') {
        finished = true;
        lasersVisible = true;
        message.textContent = '💥 Un laser ! Essaie encore.';
    }
    if (tile === 'K') {
        hasKey = true;
        message.textContent = 'Clé récupérée !';
    }
    if (tile === 'T') {
        for (let ty = 0; ty < level.length; ty++) {
            for (let tx = 0; tx < level[ty].length; tx++) {
                if (level[ty][tx] === 'T' && (tx !== x || ty !== y)) {
                    playerX = tx;
                    playerY = ty;
                }
            }
        }
    }
    if (tile === 'S') {
        const needsKey = level.join('').includes('K');
        if (needsKey && !hasKey) {
            message.textContent = 'Il te faut la clé !';
        } else {
            finished = true;
            won = true;
            message.textContent = '💎 Butin récupéré !';
            restart.textContent = levelNumber + 1 < levels.length ? 'Niveau suivant' : 'Rejouer';
        }
    }
    draw();
}

document.addEventListener('keydown', function (event) {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'ArrowUp') move(0, -1);
    if (event.key === 'ArrowDown') move(0, 1);
    if (event.key === 'ArrowLeft') move(-1, 0);
    if (event.key === 'ArrowRight') move(1, 0);
});

restart.addEventListener('click', function () {
    if (won) levelNumber = (levelNumber + 1) % levels.length;
    start();
});

start();
