class Marimo {
    constructor(x, y, size, color, isOriginal = false) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.color = color;
        this.isOriginal = isOriginal;
        
        // Random velocity
        this.vx = (Math.random() - 0.5) * 2; // -1 to 1
        this.vy = (Math.random() - 0.5) * 2;
        
        this.element = document.createElement('div');
        this.element.classList.add('marimo');
        this.element.style.width = `${size}px`;
        this.element.style.height = `${size}px`;
        this.element.style.backgroundColor = color;
        this.element.style.color = color; // For box-shadow currentColor
        
        // Initial position
        this.updatePosition();
        
        // Click event
        this.element.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent triggering background clicks if any
            spawnMarimo(this.x, this.y);
        });

        document.getElementById('game-container').appendChild(this.element);
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Boundary checks (bounce)
        const containerWidth = window.innerWidth;
        const containerHeight = window.innerHeight;

        if (this.x <= 0 || this.x + this.size >= containerWidth) {
            this.vx *= -1;
            this.x = Math.max(0, Math.min(this.x, containerWidth - this.size));
        }
        if (this.y <= 0 || this.y + this.size >= containerHeight) {
            this.vy *= -1;
            this.y = Math.max(0, Math.min(this.y, containerHeight - this.size));
        }

        this.updatePosition();
    }

    updatePosition() {
        this.element.style.left = `${this.x}px`;
        this.element.style.top = `${this.y}px`;
    }

    remove() {
        this.element.remove();
    }
}

const marimos = [];
const INITIAL_SIZE = 80;
const INITIAL_COLOR = '#10b981'; // Green

function init() {
    // Create initial green Marimo
    const startX = window.innerWidth / 2 - INITIAL_SIZE / 2;
    const startY = window.innerHeight / 2 - INITIAL_SIZE / 2;
    const initialMarimo = new Marimo(startX, startY, INITIAL_SIZE, INITIAL_COLOR, true);
    marimos.push(initialMarimo);

    // Start loop
    requestAnimationFrame(gameLoop);
}

function spawnMarimo(x, y) {
    const size = 40 + Math.random() * 60; // Random size 40-100
    const color = getRandomColor();
    
    // Slight offset so it doesn't appear exactly on top
    const offsetX = (Math.random() - 0.5) * 20;
    const offsetY = (Math.random() - 0.5) * 20;

    const newMarimo = new Marimo(x + offsetX, y + offsetY, size, color, false);
    marimos.push(newMarimo);
}

function getRandomColor() {
    const hue = Math.floor(Math.random() * 360);
    return `hsl(${hue}, 70%, 60%)`;
}

function gameLoop() {
    marimos.forEach(m => m.update());
    requestAnimationFrame(gameLoop);
}

function resetGame() {
    // Remove all non-original marimos
    for (let i = marimos.length - 1; i >= 0; i--) {
        if (!marimos[i].isOriginal) {
            marimos[i].remove();
            marimos.splice(i, 1);
        }
    }
}

document.getElementById('reset-btn').addEventListener('click', resetGame);

// Handle window resize gracefully-ish
window.addEventListener('resize', () => {
    // Could add logic to push marimos back in bounds
});

// Start
init();
