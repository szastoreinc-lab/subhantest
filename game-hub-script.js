// Game Hub JavaScript
class GameHub {
    constructor() {
        this.currentGame = null;
        this.gameInstance = null;
        this.soundEnabled = true;
        this.paused = false;
        this.init();
    }

    init() {
        this.bindEvents();
        this.setupCategoryFilter();
        console.log('Game Hub initialized successfully!');
    }

    bindEvents() {
        // Back to hub button
        document.getElementById('back-to-hub').addEventListener('click', () => {
            this.returnToHub();
        });

        // Pause button
        document.getElementById('pause-btn').addEventListener('click', () => {
            this.togglePause();
        });

        // Sound button
        document.getElementById('sound-btn').addEventListener('click', () => {
            this.toggleSound();
        });

        // Fullscreen button
        document.getElementById('fullscreen-btn').addEventListener('click', () => {
            this.toggleFullscreen();
        });

        // Restart button
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.restartGame();
        });

        // Category buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterGames(e.target.dataset.category);
            });
        });
    }

    setupCategoryFilter() {
        // Show all games by default
        this.filterGames('all');
    }

    filterGames(category) {
        // Update active category button
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-category="${category}"]`).classList.add('active');

        // Filter game cards
        const gameCards = document.querySelectorAll('.game-card');
        gameCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease-in-out';
            } else {
                card.style.display = 'none';
            }
        });
    }

    loadGame(gameType) {
        console.log(`Loading game: ${gameType}`);
        
        // Hide hub, show game container
        document.querySelector('.games-container').style.display = 'none';
        document.querySelector('.game-categories').style.display = 'none';
        document.querySelector('.hub-header').style.display = 'none';
        document.getElementById('game-container').classList.remove('hidden');

        // Set game title
        const gameTitles = {
            'racing': '🏎️ Speed Racer',
            'battle': '⚔️ Battle Arena',
            'towerdefense': '🏰 Tower Defense',
            'platformer': '🦘 Jump Master',
            'puzzle': '🧩 Match Master',
            'spaceshooter': '🚀 Space Defender',
            'snake': '🐍 Snake Classic',
            'tetris': '🧊 Tetris Classic',
            'pong': '🏓 Pong Battle',
            'flappybird': '🐦 Flappy Bird',
            'pacman': '👻 Pac-Man',
            'breakout': '🎯 Breakout',
            'brainrot': '🧠 Steal a Brainrot'
        };

        document.getElementById('current-game-title').textContent = gameTitles[gameType] || 'Game';

        // Load the specific game
        this.currentGame = gameType;
        this.loadGameInstance(gameType);
        
        // Enter fullscreen after a short delay to ensure game is loaded
        setTimeout(() => {
            this.enterFullscreen();
        }, 500);
    }

    loadGameInstance(gameType) {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = '';

        // Create canvas element
        const gameCanvas = document.createElement('canvas');
        gameCanvas.width = 800;
        gameCanvas.height = 600;
        gameCanvas.style.border = '2px solid rgba(255, 255, 255, 0.2)';
        gameCanvas.style.borderRadius = '10px';
        canvas.appendChild(gameCanvas);

        // Initialize the specific game
        switch(gameType) {
            case 'racing':
                this.gameInstance = new RacingGame(gameCanvas);
                break;
            case 'battle':
                this.gameInstance = new BattleGame(gameCanvas);
                break;
            case 'towerdefense':
                this.gameInstance = new TowerDefenseGame(gameCanvas);
                break;
            case 'platformer':
                this.gameInstance = new PlatformerGame(gameCanvas);
                break;
            case 'puzzle':
                this.gameInstance = new PuzzleGame(gameCanvas);
                break;
            case 'spaceshooter':
                this.gameInstance = new SpaceShooterGame(gameCanvas);
                break;
            case 'snake':
                this.gameInstance = new SnakeGame(gameCanvas);
                break;
            case 'tetris':
                this.gameInstance = new TetrisGame(gameCanvas);
                break;
            case 'pong':
                this.gameInstance = new PongGame(gameCanvas);
                break;
            case 'flappybird':
                this.gameInstance = new FlappyBirdGame(gameCanvas);
                break;
            case 'pacman':
                this.gameInstance = new PacManGame(gameCanvas);
                break;
            case 'breakout':
                this.gameInstance = new BreakoutGame(gameCanvas);
                break;
            case 'brainrot':
                this.gameInstance = new BrainrotGame(gameCanvas);
                break;
            default:
                console.error('Unknown game type:', gameType);
                this.showGameError('Game not found!');
        }

        if (this.gameInstance) {
            this.gameInstance.start();
        }
    }

    returnToHub() {
        // Exit fullscreen first
        this.exitFullscreen();
        
        // Stop current game
        if (this.gameInstance && this.gameInstance.stop) {
            this.gameInstance.stop();
        }

        // Show hub elements
        document.querySelector('.games-container').style.display = 'grid';
        document.querySelector('.game-categories').style.display = 'flex';
        document.querySelector('.hub-header').style.display = 'block';
        document.getElementById('game-container').classList.add('hidden');

        // Reset game state
        this.currentGame = null;
        this.gameInstance = null;
        this.paused = false;
    }

    togglePause() {
        if (this.gameInstance && this.gameInstance.togglePause) {
            this.gameInstance.togglePause();
            this.paused = !this.paused;
            
            const pauseBtn = document.getElementById('pause-btn');
            pauseBtn.textContent = this.paused ? '▶️' : '⏸️';
        }
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        
        const soundBtn = document.getElementById('sound-btn');
        soundBtn.textContent = this.soundEnabled ? '🔊' : '🔇';
        
        if (this.gameInstance && this.gameInstance.setSoundEnabled) {
            this.gameInstance.setSoundEnabled(this.soundEnabled);
        }
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Error attempting to enable fullscreen:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }

    restartGame() {
        if (this.currentGame && this.gameInstance) {
            this.loadGameInstance(this.currentGame);
        }
    }

    enterFullscreen() {
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Error attempting to enable fullscreen:', err);
            });
        }
    }

    exitFullscreen() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }

    showGameError(message) {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = `
            <div class="game-over">
                <h2>⚠️ Error</h2>
                <p>${message}</p>
                <button onclick="gameHub.returnToHub()">Back to Hub</button>
            </div>
        `;
    }
}

// Racing Game
class RacingGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.car = { x: 400, y: 500, width: 40, height: 80, speed: 0, maxSpeed: 8 };
        this.road = { width: 200, x: 300 };
        this.obstacles = [];
        this.score = 0;
        this.gameRunning = false;
        this.keys = {};
        
        this.setupControls();
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }

    start() {
        this.gameRunning = true;
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        // Car movement
        if (this.keys['ArrowLeft'] && this.car.x > this.road.x) {
            this.car.x -= 5;
        }
        if (this.keys['ArrowRight'] && this.car.x < this.road.x + this.road.width - this.car.width) {
            this.car.x += 5;
        }
        if (this.keys['ArrowUp']) {
            this.car.speed = Math.min(this.car.speed + 0.2, this.car.maxSpeed);
        }
        if (this.keys['ArrowDown']) {
            this.car.speed = Math.max(this.car.speed - 0.2, -this.car.maxSpeed/2);
        }

        // Move obstacles
        this.obstacles.forEach(obstacle => {
            obstacle.y += this.car.speed + 2;
        });

        // Remove off-screen obstacles
        this.obstacles = this.obstacles.filter(obstacle => obstacle.y < this.canvas.height);

        // Add new obstacles
        if (Math.random() < 0.02) {
            this.obstacles.push({
                x: this.road.x + Math.random() * (this.road.width - 40),
                y: -40,
                width: 40,
                height: 40
            });
        }

        // Check collisions
        this.obstacles.forEach(obstacle => {
            if (this.checkCollision(this.car, obstacle)) {
                this.gameOver();
            }
        });

        this.score += 1;
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw road
        this.ctx.fillStyle = '#34495e';
        this.ctx.fillRect(this.road.x, 0, this.road.width, this.canvas.height);

        // Draw road lines
        this.ctx.strokeStyle = '#ecf0f1';
        this.ctx.lineWidth = 2;
        this.ctx.setLineDash([20, 20]);
        this.ctx.beginPath();
        this.ctx.moveTo(this.road.x + this.road.width/2, 0);
        this.ctx.lineTo(this.road.x + this.road.width/2, this.canvas.height);
        this.ctx.stroke();
        this.ctx.setLineDash([]);

        // Draw obstacles
        this.ctx.fillStyle = '#e74c3c';
        this.obstacles.forEach(obstacle => {
            this.ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        });

        // Draw car
        this.ctx.fillStyle = '#3498db';
        this.ctx.fillRect(this.car.x, this.car.y, this.car.width, this.car.height);

        // Draw score
        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.font = '24px Arial';
        this.ctx.fillText(`Score: ${this.score}`, 20, 40);
    }

    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }

    gameOver() {
        this.gameRunning = false;
        this.showGameOver();
    }

    showGameOver() {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = `
            <div class="game-over">
                <h2>🏁 Game Over!</h2>
                <p>Final Score: ${this.score}</p>
                <button onclick="gameHub.returnToHub()">Back to Hub</button>
                <button onclick="gameHub.loadGame('racing')">Play Again</button>
            </div>
        `;
    }
}

// Battle Game
class BattleGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.player = { x: 100, y: 300, width: 50, height: 50, health: 100, maxHealth: 100 };
        this.enemy = { x: 650, y: 300, width: 50, height: 50, health: 100, maxHealth: 100 };
        this.bullets = [];
        this.enemyBullets = [];
        this.gameRunning = false;
        this.keys = {};
        
        this.setupControls();
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
            if (e.key === ' ') {
                e.preventDefault();
                this.shoot();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }

    start() {
        this.gameRunning = true;
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        // Player movement
        if (this.keys['ArrowUp'] && this.player.y > 0) {
            this.player.y -= 5;
        }
        if (this.keys['ArrowDown'] && this.player.y < this.canvas.height - this.player.height) {
            this.player.y += 5;
        }
        if (this.keys['ArrowLeft'] && this.player.x > 0) {
            this.player.x -= 5;
        }
        if (this.keys['ArrowRight'] && this.player.x < this.canvas.width/2 - this.player.width) {
            this.player.x += 5;
        }

        // Enemy AI
        if (Math.random() < 0.02) {
            this.enemyShoot();
        }

        // Move bullets
        this.bullets.forEach(bullet => {
            bullet.x += bullet.speed;
        });

        this.enemyBullets.forEach(bullet => {
            bullet.x -= bullet.speed;
        });

        // Remove off-screen bullets
        this.bullets = this.bullets.filter(bullet => bullet.x < this.canvas.width);
        this.enemyBullets = this.enemyBullets.filter(bullet => bullet.x > 0);

        // Check collisions
        this.checkCollisions();
    }

    shoot() {
        this.bullets.push({
            x: this.player.x + this.player.width,
            y: this.player.y + this.player.height/2,
            speed: 8,
            width: 10,
            height: 5
        });
    }

    enemyShoot() {
        this.enemyBullets.push({
            x: this.enemy.x,
            y: this.enemy.y + this.enemy.height/2,
            speed: 6,
            width: 10,
            height: 5
        });
    }

    checkCollisions() {
        // Player bullets hit enemy
        this.bullets.forEach((bullet, bulletIndex) => {
            if (this.checkCollision(bullet, this.enemy)) {
                this.enemy.health -= 10;
                this.bullets.splice(bulletIndex, 1);
            }
        });

        // Enemy bullets hit player
        this.enemyBullets.forEach((bullet, bulletIndex) => {
            if (this.checkCollision(bullet, this.player)) {
                this.player.health -= 10;
                this.enemyBullets.splice(bulletIndex, 1);
            }
        });

        // Check win/lose conditions
        if (this.enemy.health <= 0) {
            this.gameWin();
        } else if (this.player.health <= 0) {
            this.gameLose();
        }
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#1a1a1a';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw center line
        this.ctx.strokeStyle = '#444';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(this.canvas.width/2, 0);
        this.ctx.lineTo(this.canvas.width/2, this.canvas.height);
        this.ctx.stroke();

        // Draw player
        this.ctx.fillStyle = '#3498db';
        this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);

        // Draw enemy
        this.ctx.fillStyle = '#e74c3c';
        this.ctx.fillRect(this.enemy.x, this.enemy.y, this.enemy.width, this.enemy.height);

        // Draw bullets
        this.ctx.fillStyle = '#f39c12';
        this.bullets.forEach(bullet => {
            this.ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        });

        this.ctx.fillStyle = '#e67e22';
        this.enemyBullets.forEach(bullet => {
            this.ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        });

        // Draw health bars
        this.drawHealthBar(this.player, 20, 20);
        this.drawHealthBar(this.enemy, this.canvas.width - 220, 20);
    }

    drawHealthBar(character, x, y) {
        const barWidth = 200;
        const barHeight = 20;
        
        // Background
        this.ctx.fillStyle = '#333';
        this.ctx.fillRect(x, y, barWidth, barHeight);
        
        // Health
        this.ctx.fillStyle = character === this.player ? '#3498db' : '#e74c3c';
        const healthWidth = (character.health / character.maxHealth) * barWidth;
        this.ctx.fillRect(x, y, healthWidth, barHeight);
        
        // Border
        this.ctx.strokeStyle = '#fff';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x, y, barWidth, barHeight);
    }

    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }

    gameWin() {
        this.gameRunning = false;
        this.showGameOver('Victory!', 'You defeated the enemy!');
    }

    gameLose() {
        this.gameRunning = false;
        this.showGameOver('Defeat!', 'You were defeated!');
    }

    showGameOver(title, message) {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = `
            <div class="game-over">
                <h2>${title}</h2>
                <p>${message}</p>
                <button onclick="gameHub.returnToHub()">Back to Hub</button>
                <button onclick="gameHub.loadGame('battle')">Play Again</button>
            </div>
        `;
    }
}

// Tower Defense Game
class TowerDefenseGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.enemies = [];
        this.towers = [];
        this.bullets = [];
        this.waves = [];
        this.currentWave = 0;
        this.lives = 20;
        this.money = 100;
        this.gameRunning = false;
        this.selectedTower = null;
        
        this.setupPath();
        this.setupControls();
    }

    setupPath() {
        this.path = [
            {x: 0, y: 300},
            {x: 200, y: 300},
            {x: 200, y: 150},
            {x: 400, y: 150},
            {x: 400, y: 450},
            {x: 600, y: 450},
            {x: 600, y: 200},
            {x: 800, y: 200}
        ];
    }

    setupControls() {
        this.canvas.addEventListener('click', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            if (this.selectedTower && this.money >= 50) {
                this.placeTower(x, y);
            }
        });
    }

    start() {
        this.gameRunning = true;
        this.spawnWave();
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    spawnWave() {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                this.enemies.push({
                    x: 0,
                    y: 300,
                    pathIndex: 0,
                    health: 50,
                    maxHealth: 50,
                    speed: 1,
                    reward: 10
                });
            }, i * 1000);
        }
    }

    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        // Move enemies
        this.enemies.forEach((enemy, enemyIndex) => {
            if (enemy.pathIndex < this.path.length - 1) {
                const target = this.path[enemy.pathIndex + 1];
                const dx = target.x - enemy.x;
                const dy = target.y - enemy.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < enemy.speed) {
                    enemy.pathIndex++;
                } else {
                    enemy.x += (dx / distance) * enemy.speed;
                    enemy.y += (dy / distance) * enemy.speed;
                }
            } else {
                // Enemy reached the end
                this.lives--;
                this.enemies.splice(enemyIndex, 1);
            }
        });

        // Tower shooting
        this.towers.forEach(tower => {
            const target = this.findNearestEnemy(tower);
            if (target) {
                this.bullets.push({
                    x: tower.x,
                    y: tower.y,
                    target: target,
                    damage: 25,
                    speed: 5
                });
            }
        });

        // Move bullets
        this.bullets.forEach((bullet, bulletIndex) => {
            const dx = bullet.target.x - bullet.x;
            const dy = bullet.target.y - bullet.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < bullet.speed) {
                // Hit target
                bullet.target.health -= bullet.damage;
                this.bullets.splice(bulletIndex, 1);
                
                if (bullet.target.health <= 0) {
                    this.money += bullet.target.reward;
                    const enemyIndex = this.enemies.indexOf(bullet.target);
                    if (enemyIndex > -1) {
                        this.enemies.splice(enemyIndex, 1);
                    }
                }
            } else {
                bullet.x += (dx / distance) * bullet.speed;
                bullet.y += (dy / distance) * bullet.speed;
            }
        });

        // Check game over
        if (this.lives <= 0) {
            this.gameOver();
        }
    }

    findNearestEnemy(tower) {
        let nearest = null;
        let nearestDistance = Infinity;
        
        this.enemies.forEach(enemy => {
            const distance = Math.sqrt(
                Math.pow(enemy.x - tower.x, 2) + Math.pow(enemy.y - tower.y, 2)
            );
            
            if (distance < 100 && distance < nearestDistance) {
                nearest = enemy;
                nearestDistance = distance;
            }
        });
        
        return nearest;
    }

    placeTower(x, y) {
        if (this.money >= 50) {
            this.towers.push({
                x: x,
                y: y,
                range: 100,
                damage: 25,
                cooldown: 0
            });
            this.money -= 50;
        }
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw path
        this.ctx.strokeStyle = '#8b4513';
        this.ctx.lineWidth = 40;
        this.ctx.beginPath();
        this.ctx.moveTo(this.path[0].x, this.path[0].y);
        for (let i = 1; i < this.path.length; i++) {
            this.ctx.lineTo(this.path[i].x, this.path[i].y);
        }
        this.ctx.stroke();

        // Draw enemies
        this.ctx.fillStyle = '#e74c3c';
        this.enemies.forEach(enemy => {
            this.ctx.fillRect(enemy.x - 15, enemy.y - 15, 30, 30);
            
            // Health bar
            this.ctx.fillStyle = '#333';
            this.ctx.fillRect(enemy.x - 15, enemy.y - 25, 30, 5);
            this.ctx.fillStyle = '#e74c3c';
            const healthWidth = (enemy.health / enemy.maxHealth) * 30;
            this.ctx.fillRect(enemy.x - 15, enemy.y - 25, healthWidth, 5);
            this.ctx.fillStyle = '#e74c3c';
        });

        // Draw towers
        this.ctx.fillStyle = '#3498db';
        this.towers.forEach(tower => {
            this.ctx.fillRect(tower.x - 20, tower.y - 20, 40, 40);
        });

        // Draw bullets
        this.ctx.fillStyle = '#f39c12';
        this.bullets.forEach(bullet => {
            this.ctx.fillRect(bullet.x - 3, bullet.y - 3, 6, 6);
        });

        // Draw UI
        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.font = '20px Arial';
        this.ctx.fillText(`Lives: ${this.lives}`, 20, 30);
        this.ctx.fillText(`Money: $${this.money}`, 20, 60);
        this.ctx.fillText(`Enemies: ${this.enemies.length}`, 20, 90);
        
        this.ctx.fillText('Click to place tower ($50)', 20, this.canvas.height - 20);
    }

    gameOver() {
        this.gameRunning = false;
        this.showGameOver();
    }

    showGameOver() {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = `
            <div class="game-over">
                <h2>🏰 Game Over!</h2>
                <p>You defended ${20 - this.lives} waves!</p>
                <button onclick="gameHub.returnToHub()">Back to Hub</button>
                <button onclick="gameHub.loadGame('towerdefense')">Play Again</button>
            </div>
        `;
    }
}

// Platformer Game
class PlatformerGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.player = { x: 100, y: 400, width: 30, height: 30, vx: 0, vy: 0, onGround: false };
        this.platforms = [
            {x: 0, y: 550, width: 200, height: 50},
            {x: 250, y: 500, width: 150, height: 50},
            {x: 450, y: 450, width: 150, height: 50},
            {x: 650, y: 400, width: 150, height: 50},
            {x: 0, y: 550, width: 800, height: 50}
        ];
        this.coins = [
            {x: 300, y: 450, collected: false},
            {x: 500, y: 400, collected: false},
            {x: 700, y: 350, collected: false}
        ];
        this.score = 0;
        this.gameRunning = false;
        this.keys = {};
        
        this.setupControls();
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }

    start() {
        this.gameRunning = true;
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        // Player movement
        if (this.keys['ArrowLeft']) {
            this.player.vx = -5;
        } else if (this.keys['ArrowRight']) {
            this.player.vx = 5;
        } else {
            this.player.vx = 0;
        }

        if (this.keys['ArrowUp'] && this.player.onGround) {
            this.player.vy = -15;
            this.player.onGround = false;
        }

        // Apply gravity
        this.player.vy += 0.8;

        // Update position
        this.player.x += this.player.vx;
        this.player.y += this.player.vy;

        // Check platform collisions
        this.player.onGround = false;
        this.platforms.forEach(platform => {
            if (this.checkCollision(this.player, platform)) {
                if (this.player.vy > 0) {
                    this.player.y = platform.y - this.player.height;
                    this.player.vy = 0;
                    this.player.onGround = true;
                }
            }
        });

        // Check coin collection
        this.coins.forEach(coin => {
            if (!coin.collected && this.checkCollision(this.player, coin)) {
                coin.collected = true;
                this.score += 100;
            }
        });

        // Check win condition
        if (this.coins.every(coin => coin.collected)) {
            this.gameWin();
        }

        // Check if player fell
        if (this.player.y > this.canvas.height) {
            this.gameOver();
        }
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#87CEEB';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw platforms
        this.ctx.fillStyle = '#8B4513';
        this.platforms.forEach(platform => {
            this.ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        });

        // Draw coins
        this.coins.forEach(coin => {
            if (!coin.collected) {
                this.ctx.fillStyle = '#FFD700';
                this.ctx.beginPath();
                this.ctx.arc(coin.x + 15, coin.y + 15, 15, 0, Math.PI * 2);
                this.ctx.fill();
            }
        });

        // Draw player
        this.ctx.fillStyle = '#FF6B6B';
        this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);

        // Draw score
        this.ctx.fillStyle = '#000';
        this.ctx.font = '24px Arial';
        this.ctx.fillText(`Score: ${this.score}`, 20, 40);
    }

    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }

    gameWin() {
        this.gameRunning = false;
        this.showGameOver('Victory!', 'You collected all coins!');
    }

    gameOver() {
        this.gameRunning = false;
        this.showGameOver('Game Over!', 'You fell off the platform!');
    }

    showGameOver(title, message) {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = `
            <div class="game-over">
                <h2>${title}</h2>
                <p>${message}</p>
                <p>Final Score: ${this.score}</p>
                <button onclick="gameHub.returnToHub()">Back to Hub</button>
                <button onclick="gameHub.loadGame('platformer')">Play Again</button>
            </div>
        `;
    }
}

// Initialize the game hub when page loads
let gameHub;
window.addEventListener('load', () => {
    gameHub = new GameHub();
});

// Missing Game Implementations
class PuzzleGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.grid = [];
        this.score = 0;
        this.gameRunning = false;
        this.setupGrid();
    }

    setupGrid() {
        for (let i = 0; i < 8; i++) {
            this.grid[i] = [];
            for (let j = 0; j < 8; j++) {
                this.grid[i][j] = Math.floor(Math.random() * 5);
            }
        }
    }

    start() {
        this.gameRunning = true;
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    gameLoop() {
        if (!this.gameRunning) return;
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }

    draw() {
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        const cellSize = 60;
        const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6'];

        for (let i = 0; i < 8; i++) {
            for (let j = 0; j < 8; j++) {
                this.ctx.fillStyle = colors[this.grid[i][j]];
                this.ctx.fillRect(j * cellSize + 10, i * cellSize + 10, cellSize - 5, cellSize - 5);
            }
        }

        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.font = '24px Arial';
        this.ctx.fillText(`Score: ${this.score}`, 20, this.canvas.height - 20);
    }
}

class SnakeGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.snake = [{x: 10, y: 10}];
        this.direction = {x: 0, y: 0};
        this.food = {x: 15, y: 15};
        this.score = 0;
        this.gameRunning = false;
        this.keys = {};
        this.setupControls();
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
    }

    start() {
        this.gameRunning = true;
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        setTimeout(() => this.gameLoop(), 150);
    }

    update() {
        if (this.keys['ArrowUp'] && this.direction.y !== 1) {
            this.direction = {x: 0, y: -1};
        }
        if (this.keys['ArrowDown'] && this.direction.y !== -1) {
            this.direction = {x: 0, y: 1};
        }
        if (this.keys['ArrowLeft'] && this.direction.x !== 1) {
            this.direction = {x: -1, y: 0};
        }
        if (this.keys['ArrowRight'] && this.direction.x !== -1) {
            this.direction = {x: 1, y: 0};
        }

        const head = {x: this.snake[0].x + this.direction.x, y: this.snake[0].y + this.direction.y};
        
        if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20) {
            this.gameOver();
            return;
        }

        this.snake.unshift(head);

        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            this.food = {x: Math.floor(Math.random() * 20), y: Math.floor(Math.random() * 20)};
        } else {
            this.snake.pop();
        }
    }

    draw() {
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.fillStyle = '#2ecc71';
        this.snake.forEach(segment => {
            this.ctx.fillRect(segment.x * 30, segment.y * 30, 28, 28);
        });

        this.ctx.fillStyle = '#e74c3c';
        this.ctx.fillRect(this.food.x * 30, this.food.y * 30, 28, 28);

        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.font = '24px Arial';
        this.ctx.fillText(`Score: ${this.score}`, 20, 40);
    }

    gameOver() {
        this.gameRunning = false;
        this.showGameOver();
    }

    showGameOver() {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = `
            <div class="game-over">
                <h2>🐍 Game Over!</h2>
                <p>Final Score: ${this.score}</p>
                <button onclick="gameHub.returnToHub()">Back to Hub</button>
                <button onclick="gameHub.loadGame('snake')">Play Again</button>
            </div>
        `;
    }
}

class TetrisGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.board = [];
        this.currentPiece = null;
        this.score = 0;
        this.gameRunning = false;
        this.keys = {};
        this.setupBoard();
        this.setupControls();
    }

    setupBoard() {
        for (let i = 0; i < 20; i++) {
            this.board[i] = [];
            for (let j = 0; j < 10; j++) {
                this.board[i][j] = 0;
            }
        }
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
    }

    start() {
        this.gameRunning = true;
        this.spawnPiece();
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        setTimeout(() => this.gameLoop(), 500);
    }

    spawnPiece() {
        const pieces = [
            [[1,1,1,1]],
            [[1,1],[1,1]],
            [[1,1,1],[0,1,0]],
            [[1,1,1],[1,0,0]],
            [[1,1,1],[0,0,1]]
        ];
        
        this.currentPiece = {
            shape: pieces[Math.floor(Math.random() * pieces.length)],
            x: 4,
            y: 0
        };
    }

    update() {
        if (!this.currentPiece) return;

        if (this.keys['ArrowLeft']) {
            this.currentPiece.x--;
        }
        if (this.keys['ArrowRight']) {
            this.currentPiece.x++;
        }
        if (this.keys['ArrowDown']) {
            this.currentPiece.y++;
        }

        this.currentPiece.y++;
        
        if (this.currentPiece.y >= 20) {
            this.placePiece();
            this.spawnPiece();
        }
    }

    placePiece() {
        // Place piece logic here
        this.spawnPiece();
    }

    draw() {
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        const cellSize = 30;
        
        for (let i = 0; i < 20; i++) {
            for (let j = 0; j < 10; j++) {
                if (this.board[i][j]) {
                    this.ctx.fillStyle = '#3498db';
                    this.ctx.fillRect(j * cellSize, i * cellSize, cellSize - 1, cellSize - 1);
                }
            }
        }

        if (this.currentPiece) {
            this.ctx.fillStyle = '#e74c3c';
            this.currentPiece.shape.forEach((row, i) => {
                row.forEach((cell, j) => {
                    if (cell) {
                        this.ctx.fillRect(
                            (this.currentPiece.x + j) * cellSize,
                            (this.currentPiece.y + i) * cellSize,
                            cellSize - 1,
                            cellSize - 1
                        );
                    }
                });
            });
        }

        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.font = '24px Arial';
        this.ctx.fillText(`Score: ${this.score}`, 20, 40);
    }
}

class PongGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.ball = {x: 400, y: 300, vx: 5, vy: 5, size: 10};
        this.paddle1 = {x: 50, y: 250, width: 20, height: 100};
        this.paddle2 = {x: 730, y: 250, width: 20, height: 100};
        this.score1 = 0;
        this.score2 = 0;
        this.gameRunning = false;
        this.keys = {};
        this.setupControls();
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }

    start() {
        this.gameRunning = true;
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        // Move paddles
        if (this.keys['w'] && this.paddle1.y > 0) {
            this.paddle1.y -= 5;
        }
        if (this.keys['s'] && this.paddle1.y < this.canvas.height - this.paddle1.height) {
            this.paddle1.y += 5;
        }

        // AI paddle
        if (this.ball.y < this.paddle2.y + this.paddle2.height/2 && this.paddle2.y > 0) {
            this.paddle2.y -= 3;
        }
        if (this.ball.y > this.paddle2.y + this.paddle2.height/2 && this.paddle2.y < this.canvas.height - this.paddle2.height) {
            this.paddle2.y += 3;
        }

        // Move ball
        this.ball.x += this.ball.vx;
        this.ball.y += this.ball.vy;

        // Ball collision with paddles
        if (this.ball.x <= this.paddle1.x + this.paddle1.width && 
            this.ball.y >= this.paddle1.y && 
            this.ball.y <= this.paddle1.y + this.paddle1.height) {
            this.ball.vx = -this.ball.vx;
        }

        if (this.ball.x >= this.paddle2.x && 
            this.ball.y >= this.paddle2.y && 
            this.ball.y <= this.paddle2.y + this.paddle2.height) {
            this.ball.vx = -this.ball.vx;
        }

        // Ball collision with walls
        if (this.ball.y <= 0 || this.ball.y >= this.canvas.height) {
            this.ball.vy = -this.ball.vy;
        }

        // Score
        if (this.ball.x < 0) {
            this.score2++;
            this.resetBall();
        }
        if (this.ball.x > this.canvas.width) {
            this.score1++;
            this.resetBall();
        }
    }

    resetBall() {
        this.ball.x = this.canvas.width / 2;
        this.ball.y = this.canvas.height / 2;
        this.ball.vx = (Math.random() > 0.5 ? 1 : -1) * 5;
        this.ball.vy = (Math.random() > 0.5 ? 1 : -1) * 5;
    }

    draw() {
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw paddles
        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.fillRect(this.paddle1.x, this.paddle1.y, this.paddle1.width, this.paddle1.height);
        this.ctx.fillRect(this.paddle2.x, this.paddle2.y, this.paddle2.width, this.paddle2.height);

        // Draw ball
        this.ctx.fillStyle = '#e74c3c';
        this.ctx.fillRect(this.ball.x, this.ball.y, this.ball.size, this.ball.size);

        // Draw scores
        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.font = '48px Arial';
        this.ctx.fillText(this.score1, 200, 100);
        this.ctx.fillText(this.score2, 600, 100);
    }
}

class FlappyBirdGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.bird = {x: 100, y: 300, vy: 0, size: 20};
        this.pipes = [];
        this.score = 0;
        this.gameRunning = false;
        this.keys = {};
        this.setupControls();
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            if (e.key === ' ') {
                e.preventDefault();
                this.keys[' '] = true;
            }
        });
    }

    start() {
        this.gameRunning = true;
        this.spawnPipe();
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        if (this.keys[' ']) {
            this.bird.vy = -8;
            this.keys[' '] = false;
        }

        this.bird.vy += 0.5;
        this.bird.y += this.bird.vy;

        // Move pipes
        this.pipes.forEach(pipe => {
            pipe.x -= 2;
        });

        // Remove off-screen pipes
        this.pipes = this.pipes.filter(pipe => pipe.x > -50);

        // Spawn new pipes
        if (Math.random() < 0.01) {
            this.spawnPipe();
        }

        // Check collisions
        this.pipes.forEach(pipe => {
            if (this.bird.x < pipe.x + 50 && this.bird.x + this.bird.size > pipe.x) {
                if (this.bird.y < pipe.top || this.bird.y + this.bird.size > pipe.bottom) {
                    this.gameOver();
                }
            }
        });

        // Check boundaries
        if (this.bird.y < 0 || this.bird.y > this.canvas.height) {
            this.gameOver();
        }
    }

    spawnPipe() {
        const gap = 150;
        const topHeight = Math.random() * (this.canvas.height - gap - 100) + 50;
        this.pipes.push({
            x: this.canvas.width,
            top: topHeight,
            bottom: topHeight + gap
        });
    }

    draw() {
        this.ctx.fillStyle = '#87CEEB';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw pipes
        this.ctx.fillStyle = '#2ecc71';
        this.pipes.forEach(pipe => {
            this.ctx.fillRect(pipe.x, 0, 50, pipe.top);
            this.ctx.fillRect(pipe.x, pipe.bottom, 50, this.canvas.height - pipe.bottom);
        });

        // Draw bird
        this.ctx.fillStyle = '#f39c12';
        this.ctx.fillRect(this.bird.x, this.bird.y, this.bird.size, this.bird.size);

        // Draw score
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.font = '48px Arial';
        this.ctx.fillText(this.score, this.canvas.width / 2 - 50, 100);
    }

    gameOver() {
        this.gameRunning = false;
        this.showGameOver();
    }

    showGameOver() {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = `
            <div class="game-over">
                <h2>🐦 Game Over!</h2>
                <p>Final Score: ${this.score}</p>
                <button onclick="gameHub.returnToHub()">Back to Hub</button>
                <button onclick="gameHub.loadGame('flappybird')">Play Again</button>
            </div>
        `;
    }
}

class PacManGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.pacman = {x: 10, y: 10, direction: 'right'};
        this.dots = [];
        this.score = 0;
        this.gameRunning = false;
        this.keys = {};
        this.setupDots();
        this.setupControls();
    }

    setupDots() {
        for (let i = 0; i < 20; i++) {
            for (let j = 0; j < 20; j++) {
                if (Math.random() > 0.3) {
                    this.dots.push({x: i, y: j});
                }
            }
        }
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
    }

    start() {
        this.gameRunning = true;
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        setTimeout(() => this.gameLoop(), 200);
    }

    update() {
        if (this.keys['ArrowUp']) this.pacman.direction = 'up';
        if (this.keys['ArrowDown']) this.pacman.direction = 'down';
        if (this.keys['ArrowLeft']) this.pacman.direction = 'left';
        if (this.keys['ArrowRight']) this.pacman.direction = 'right';

        switch(this.pacman.direction) {
            case 'up': this.pacman.y--; break;
            case 'down': this.pacman.y++; break;
            case 'left': this.pacman.x--; break;
            case 'right': this.pacman.x++; break;
        }

        // Keep pacman in bounds
        this.pacman.x = Math.max(0, Math.min(19, this.pacman.x));
        this.pacman.y = Math.max(0, Math.min(19, this.pacman.y));

        // Check dot collection
        this.dots = this.dots.filter(dot => {
            if (dot.x === this.pacman.x && dot.y === this.pacman.y) {
                this.score += 10;
                return false;
            }
            return true;
        });

        if (this.dots.length === 0) {
            this.gameWin();
        }
    }

    draw() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        const cellSize = 30;

        // Draw dots
        this.ctx.fillStyle = '#ffff00';
        this.dots.forEach(dot => {
            this.ctx.fillRect(dot.x * cellSize + 10, dot.y * cellSize + 10, 10, 10);
        });

        // Draw pacman
        this.ctx.fillStyle = '#ffff00';
        this.ctx.fillRect(this.pacman.x * cellSize, this.pacman.y * cellSize, cellSize - 5, cellSize - 5);

        // Draw score
        this.ctx.fillStyle = '#fff';
        this.ctx.font = '24px Arial';
        this.ctx.fillText(`Score: ${this.score}`, 20, 40);
    }

    gameWin() {
        this.gameRunning = false;
        this.showGameWin();
    }

    showGameWin() {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = `
            <div class="game-over">
                <h2>👻 You Win!</h2>
                <p>Final Score: ${this.score}</p>
                <button onclick="gameHub.returnToHub()">Back to Hub</button>
                <button onclick="gameHub.loadGame('pacman')">Play Again</button>
            </div>
        `;
    }
}

class BreakoutGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.paddle = {x: 350, y: 550, width: 100, height: 20};
        this.ball = {x: 400, y: 300, vx: 5, vy: -5, size: 10};
        this.bricks = [];
        this.score = 0;
        this.gameRunning = false;
        this.keys = {};
        this.setupBricks();
        this.setupControls();
    }

    setupBricks() {
        for (let i = 0; i < 8; i++) {
            for (let j = 0; j < 5; j++) {
                this.bricks.push({x: i * 100, y: j * 30, width: 95, height: 25});
            }
        }
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }

    start() {
        this.gameRunning = true;
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        // Move paddle
        if (this.keys['ArrowLeft'] && this.paddle.x > 0) {
            this.paddle.x -= 5;
        }
        if (this.keys['ArrowRight'] && this.paddle.x < this.canvas.width - this.paddle.width) {
            this.paddle.x += 5;
        }

        // Move ball
        this.ball.x += this.ball.vx;
        this.ball.y += this.ball.vy;

        // Ball collision with walls
        if (this.ball.x <= 0 || this.ball.x >= this.canvas.width) {
            this.ball.vx = -this.ball.vx;
        }
        if (this.ball.y <= 0) {
            this.ball.vy = -this.ball.vy;
        }

        // Ball collision with paddle
        if (this.ball.y >= this.paddle.y && 
            this.ball.x >= this.paddle.x && 
            this.ball.x <= this.paddle.x + this.paddle.width) {
            this.ball.vy = -this.ball.vy;
        }

        // Ball collision with bricks
        this.bricks = this.bricks.filter(brick => {
            if (this.ball.x >= brick.x && this.ball.x <= brick.x + brick.width &&
                this.ball.y >= brick.y && this.ball.y <= brick.y + brick.height) {
                this.score += 10;
                this.ball.vy = -this.ball.vy;
                return false;
            }
            return true;
        });

        // Check game over
        if (this.ball.y > this.canvas.height) {
            this.gameOver();
        }

        if (this.bricks.length === 0) {
            this.gameWin();
        }
    }

    draw() {
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw bricks
        this.ctx.fillStyle = '#e74c3c';
        this.bricks.forEach(brick => {
            this.ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
        });

        // Draw paddle
        this.ctx.fillStyle = '#3498db';
        this.ctx.fillRect(this.paddle.x, this.paddle.y, this.paddle.width, this.paddle.height);

        // Draw ball
        this.ctx.fillStyle = '#f39c12';
        this.ctx.fillRect(this.ball.x, this.ball.y, this.ball.size, this.ball.size);

        // Draw score
        this.ctx.fillStyle = '#ecf0f1';
        this.ctx.font = '24px Arial';
        this.ctx.fillText(`Score: ${this.score}`, 20, 40);
    }

    gameOver() {
        this.gameRunning = false;
        this.showGameOver();
    }

    gameWin() {
        this.gameRunning = false;
        this.showGameWin();
    }

    showGameOver() {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = `
            <div class="game-over">
                <h2>🎯 Game Over!</h2>
                <p>Final Score: ${this.score}</p>
                <button onclick="gameHub.returnToHub()">Back to Hub</button>
                <button onclick="gameHub.loadGame('breakout')">Play Again</button>
            </div>
        `;
    }

    showGameWin() {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = `
            <div class="game-over">
                <h2>🎯 You Win!</h2>
                <p>Final Score: ${this.score}</p>
                <button onclick="gameHub.returnToHub()">Back to Hub</button>
                <button onclick="gameHub.loadGame('breakout')">Play Again</button>
            </div>
        `;
    }
}

class BrainrotGame {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.player = {x: 400, y: 500, width: 40, height: 40, speed: 5};
        this.brainrotItems = [];
        this.obstacles = [];
        this.score = 0;
        this.level = 1;
        this.gameRunning = false;
        this.keys = {};
        this.spawnTimer = 0;
        this.obstacleTimer = 0;
        this.setupControls();
        this.spawnInitialItems();
    }

    setupControls() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }

    start() {
        this.gameRunning = true;
        this.gameLoop();
    }

    stop() {
        this.gameRunning = false;
    }

    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }

    update() {
        // Player movement
        if (this.keys['ArrowLeft'] && this.player.x > 0) {
            this.player.x -= this.player.speed;
        }
        if (this.keys['ArrowRight'] && this.player.x < this.canvas.width - this.player.width) {
            this.player.x += this.player.speed;
        }
        if (this.keys['ArrowUp'] && this.player.y > 0) {
            this.player.y -= this.player.speed;
        }
        if (this.keys['ArrowDown'] && this.player.y < this.canvas.height - this.player.height) {
            this.player.y += this.player.speed;
        }

        // Spawn brainrot items
        this.spawnTimer++;
        if (this.spawnTimer > 60 - (this.level * 5)) {
            this.spawnBrainrotItem();
            this.spawnTimer = 0;
        }

        // Spawn obstacles
        this.obstacleTimer++;
        if (this.obstacleTimer > 120 - (this.level * 10)) {
            this.spawnObstacle();
            this.obstacleTimer = 0;
        }

        // Move brainrot items
        this.brainrotItems.forEach((item, index) => {
            item.y += item.speed;
            if (item.y > this.canvas.height) {
                this.brainrotItems.splice(index, 1);
            }
        });

        // Move obstacles
        this.obstacles.forEach((obstacle, index) => {
            obstacle.y += obstacle.speed;
            if (obstacle.y > this.canvas.height) {
                this.obstacles.splice(index, 1);
            }
        });

        // Check collisions with brainrot items
        this.brainrotItems.forEach((item, index) => {
            if (this.checkCollision(this.player, item)) {
                this.score += item.value;
                this.brainrotItems.splice(index, 1);
                this.checkLevelUp();
            }
        });

        // Check collisions with obstacles
        this.obstacles.forEach((obstacle, index) => {
            if (this.checkCollision(this.player, obstacle)) {
                this.gameOver();
            }
        });
    }

    spawnInitialItems() {
        for (let i = 0; i < 5; i++) {
            this.spawnBrainrotItem();
        }
    }

    spawnBrainrotItem() {
        const types = [
            {emoji: '🧠', value: 10, color: '#ff6b6b', speed: 2},
            {emoji: '💀', value: 20, color: '#4ecdc4', speed: 3},
            {emoji: '👻', value: 15, color: '#45b7d1', speed: 2.5},
            {emoji: '🎭', value: 25, color: '#f9ca24', speed: 4},
            {emoji: '🔥', value: 30, color: '#e74c3c', speed: 5}
        ];
        
        const type = types[Math.floor(Math.random() * types.length)];
        
        this.brainrotItems.push({
            x: Math.random() * (this.canvas.width - 30),
            y: -30,
            width: 30,
            height: 30,
            emoji: type.emoji,
            value: type.value,
            color: type.color,
            speed: type.speed
        });
    }

    spawnObstacle() {
        const obstacles = [
            {emoji: '💣', color: '#2c3e50', speed: 3},
            {emoji: '⚡', color: '#f39c12', speed: 4},
            {emoji: '🌪️', color: '#9b59b6', speed: 2.5},
            {emoji: '❌', color: '#e74c3c', speed: 3.5}
        ];
        
        const obstacle = obstacles[Math.floor(Math.random() * obstacles.length)];
        
        this.obstacles.push({
            x: Math.random() * (this.canvas.width - 30),
            y: -30,
            width: 30,
            height: 30,
            emoji: obstacle.emoji,
            color: obstacle.color,
            speed: obstacle.speed
        });
    }

    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }

    checkLevelUp() {
        if (this.score > 0 && this.score % 100 === 0) {
            this.level++;
            this.player.speed = Math.min(this.player.speed + 0.5, 8);
        }
    }

    draw() {
        // Clear canvas with dark background
        this.ctx.fillStyle = '#1a1a1a';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw brainrot items
        this.brainrotItems.forEach(item => {
            this.ctx.fillStyle = item.color;
            this.ctx.fillRect(item.x, item.y, item.width, item.height);
            this.ctx.fillStyle = '#fff';
            this.ctx.font = '20px Arial';
            this.ctx.fillText(item.emoji, item.x + 5, item.y + 22);
        });

        // Draw obstacles
        this.obstacles.forEach(obstacle => {
            this.ctx.fillStyle = obstacle.color;
            this.ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
            this.ctx.fillStyle = '#fff';
            this.ctx.font = '20px Arial';
            this.ctx.fillText(obstacle.emoji, obstacle.x + 5, obstacle.y + 22);
        });

        // Draw player
        this.ctx.fillStyle = '#00ff00';
        this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);
        this.ctx.fillStyle = '#000';
        this.ctx.font = '24px Arial';
        this.ctx.fillText('🧠', this.player.x + 8, this.player.y + 28);

        // Draw UI
        this.ctx.fillStyle = '#fff';
        this.ctx.font = '24px Arial';
        this.ctx.fillText(`Score: ${this.score}`, 20, 40);
        this.ctx.fillText(`Level: ${this.level}`, 20, 70);
        
        // Draw instructions
        this.ctx.font = '16px Arial';
        this.ctx.fillText('Arrow Keys: Move | Collect 🧠💀👻🎭🔥 | Avoid 💣⚡🌪️❌', 20, this.canvas.height - 20);
    }

    gameOver() {
        this.gameRunning = false;
        this.showGameOver();
    }

    showGameOver() {
        const canvas = document.getElementById('game-canvas');
        canvas.innerHTML = `
            <div class="game-over">
                <h2>🧠 Brainrot Over!</h2>
                <p>Final Score: ${this.score}</p>
                <p>Level Reached: ${this.level}</p>
                <button onclick="gameHub.returnToHub()">Back to Hub</button>
                <button onclick="gameHub.loadGame('brainrot')">Steal More Brainrot!</button>
            </div>
        `;
    }
}

// Global function for loading games
function loadGame(gameType) {
    if (gameHub) {
        gameHub.loadGame(gameType);
    }
}
