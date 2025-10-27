class GameHub {
    constructor() {
        this.currentGame = null;
        this.soundEnabled = true;
        this.gameMusic = null;
        this.audioContext = null;
        this.coins = 1000;
        
        this.games = {
            tetris: {
                title: "Animal Tetris",
                description: "Drop adorable animal shapes and clear lines!",
                icon: "🧱"
            },
            'speed-button': {
                title: "Speed Button",
                description: "Click buttons as fast as you can!",
                icon: "⚡"
            },
            'fruit-slice': {
                title: "Fruit Slice",
                description: "Slice fruits and avoid bombs!",
                icon: "🍎"
            },
            painting: {
                title: "Digital Paint",
                description: "Create beautiful digital artwork!",
                icon: "🎨"
            },
            memory: {
                title: "Memory Match",
                description: "Test your memory with card matching!",
                icon: "🧠"
            },
            snake: {
                title: "Snake Game",
                description: "Classic snake game with modern twist!",
                icon: "🐍"
            },
            'battle-1v1': {
                title: "1v1 Battle Arena",
                description: "Epic 1v1 combat with weapons and power-ups!",
                icon: "⚔️"
            },
            platformer: {
                title: "Adventure Runner",
                description: "Jump, run, and collect coins in this platformer!",
                icon: "🏃"
            },
            racing: {
                title: "Speed Racer",
                description: "Race against time in this fast-paced driving game!",
                icon: "🏎️"
            },
            puzzle: {
                title: "Block Puzzle",
                description: "Match blocks and clear the board in this puzzle game!",
                icon: "🧩"
            },
            'tower-defense': {
                title: "Tower Defense",
                description: "Defend your base with strategic tower placement!",
                icon: "🏰"
            },
            'space-shooter': {
                title: "Space Shooter",
                description: "Pilot your spaceship and destroy enemy ships!",
                icon: "🚀"
            },
            'flappy-bird': {
                title: "Flappy Adventure",
                description: "Navigate through obstacles in this flying adventure!",
                icon: "🐦"
            }
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.updateCoinsDisplay();
    }
    
    bindEvents() {
        // Game card clicks
        document.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const gameType = card.dataset.game;
                this.loadGame(gameType);
            });
        });
        
        // Back to hub button
        document.getElementById('back-to-hub').addEventListener('click', () => {
            this.backToHub();
        });
        
        // Control buttons
        document.getElementById('pause-btn').addEventListener('click', () => {
            this.togglePause();
        });
        
        document.getElementById('sound-btn').addEventListener('click', () => {
            this.toggleSound();
        });
        
        // Initialize audio context on first user interaction
        document.addEventListener('click', () => {
            this.initializeAudioContext();
        }, { once: true });
    }
    
    initializeAudioContext() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }
    
    loadGame(gameType) {
        this.currentGame = gameType;
        const game = this.games[gameType];
        
        // Update UI
        document.getElementById('hub-screen').classList.remove('active');
        document.getElementById('game-container').classList.add('active');
        document.getElementById('current-game-title').textContent = game.title;
        
        // Load game content
        this.loadGameContent(gameType);
        
        // Play game start sound
        this.playSound('gameStart');
    }
    
    loadGameContent(gameType) {
        const gameContent = document.getElementById('game-content');
        gameContent.innerHTML = '';
        
        switch(gameType) {
            case 'tetris':
                this.loadTetrisGame(gameContent);
                break;
            case 'speed-button':
                this.loadSpeedButtonGame(gameContent);
                break;
            case 'fruit-slice':
                this.loadFruitSliceGame(gameContent);
                break;
            case 'painting':
                this.loadPaintingGame(gameContent);
                break;
            case 'memory':
                this.loadMemoryGame(gameContent);
                break;
            case 'snake':
                this.loadSnakeGame(gameContent);
                break;
            case 'battle-1v1':
                this.loadBattle1v1Game(gameContent);
                break;
            case 'platformer':
                this.loadPlatformerGame(gameContent);
                break;
            case 'racing':
                this.loadRacingGame(gameContent);
                break;
            case 'puzzle':
                this.loadPuzzleGame(gameContent);
                break;
            case 'tower-defense':
                this.loadTowerDefenseGame(gameContent);
                break;
            case 'space-shooter':
                this.loadSpaceShooterGame(gameContent);
                break;
            case 'flappy-bird':
                this.loadFlappyBirdGame(gameContent);
                break;
        }
    }
    
    loadTetrisGame(container) {
        container.innerHTML = `
            <div class="tetris-game">
                <div class="tetris-board" id="tetris-board"></div>
                <div class="tetris-sidebar">
                    <div class="score-display">
                        <h3>Score: <span id="tetris-score">0</span></h3>
                        <h3>Lines: <span id="tetris-lines">0</span></h3>
                        <h3>Level: <span id="tetris-level">1</span></h3>
                    </div>
                    <div class="next-piece">
                        <h3>Next:</h3>
                        <div id="next-piece"></div>
                    </div>
                    <div class="controls">
                        <button id="start-tetris" class="play-btn">Start Game</button>
                        <button id="pause-tetris" class="control-btn">Pause</button>
                    </div>
                </div>
            </div>
        `;
        
        // Initialize Tetris game
        this.tetrisGame = new TetrisGame();
    }
    
    loadSpeedButtonGame(container) {
        container.innerHTML = `
            <div class="speed-button-game">
                <h3>Speed Button Challenge</h3>
                <p>Click the button as many times as you can in 30 seconds!</p>
                <div class="score-display">
                    <h3>Score: <span id="speed-score">0</span></h3>
                    <h3>Time: <span id="speed-time">30</span>s</h3>
                </div>
                <div class="speed-button" id="speed-button">Click Me!</div>
                <div class="controls">
                    <button id="start-speed" class="play-btn">Start Challenge</button>
                    <button id="reset-speed" class="control-btn">Reset</button>
                </div>
            </div>
        `;
        
        // Initialize Speed Button game
        this.speedButtonGame = new SpeedButtonGame();
    }
    
    loadFruitSliceGame(container) {
        container.innerHTML = `
            <div class="fruit-slice-game" id="fruit-game">
                <div class="score-display">
                    <h3>Score: <span id="fruit-score">0</span></h3>
                    <h3>Lives: <span id="fruit-lives">3</span></h3>
                </div>
                <div class="controls">
                    <button id="start-fruit" class="play-btn">Start Slicing</button>
                    <button id="pause-fruit" class="control-btn">Pause</button>
                </div>
            </div>
        `;
        
        // Initialize Fruit Slice game
        this.fruitSliceGame = new FruitSliceGame();
    }
    
    loadPaintingGame(container) {
        container.innerHTML = `
            <div class="painting-game">
                <h3>Digital Paint Studio</h3>
                <div class="color-palette">
                    <div class="color-btn active" data-color="#ff0000" style="background: #ff0000;"></div>
                    <div class="color-btn" data-color="#00ff00" style="background: #00ff00;"></div>
                    <div class="color-btn" data-color="#0000ff" style="background: #0000ff;"></div>
                    <div class="color-btn" data-color="#ffff00" style="background: #ffff00;"></div>
                    <div class="color-btn" data-color="#ff00ff" style="background: #ff00ff;"></div>
                    <div class="color-btn" data-color="#00ffff" style="background: #00ffff;"></div>
                    <div class="color-btn" data-color="#000000" style="background: #000000;"></div>
                    <div class="color-btn" data-color="#ffffff" style="background: #ffffff; border: 2px solid #ccc;"></div>
                </div>
                <canvas class="painting-canvas" id="painting-canvas" width="600" height="400"></canvas>
                <div class="controls">
                    <button id="clear-canvas" class="control-btn">Clear Canvas</button>
                    <button id="save-painting" class="control-btn">Save Artwork</button>
                </div>
            </div>
        `;
        
        // Initialize Painting game
        this.paintingGame = new PaintingGame();
    }
    
    loadMemoryGame(container) {
        container.innerHTML = `
            <div class="memory-game-container">
                <h3>Memory Match Challenge</h3>
                <div class="score-display">
                    <h3>Moves: <span id="memory-moves">0</span></h3>
                    <h3>Matches: <span id="memory-matches">0</span>/8</h3>
                </div>
                <div class="memory-game" id="memory-game"></div>
                <div class="controls">
                    <button id="start-memory" class="play-btn">Start Game</button>
                    <button id="reset-memory" class="control-btn">New Game</button>
                </div>
            </div>
        `;
        
        // Initialize Memory game
        this.memoryGame = new MemoryGame();
    }
    
    loadSnakeGame(container) {
        container.innerHTML = `
            <div class="snake-game">
                <h3>Snake Adventure</h3>
                <div class="score-display">
                    <h3>Score: <span id="snake-score">0</span></h3>
                    <h3>High Score: <span id="snake-high-score">0</span></h3>
                </div>
                <canvas class="snake-board" id="snake-canvas" width="400" height="400"></canvas>
                <div class="controls">
                    <button id="start-snake" class="play-btn">Start Game</button>
                    <button id="pause-snake" class="control-btn">Pause</button>
                </div>
                <div class="instructions">
                    <p>Use arrow keys to control the snake. Eat food to grow and avoid hitting walls or yourself!</p>
                </div>
            </div>
        `;
        
        // Initialize Snake game
        this.snakeGame = new SnakeGame();
    }
    
    loadBattle1v1Game(container) {
        container.innerHTML = `
            <div class="battle-game">
                <h3>1v1 Battle Arena</h3>
                <div class="score-display">
                    <div class="health-bar player1-health">
                        <div class="health-fill" id="player1-health" style="width: 100%;"></div>
                    </div>
                    <div class="health-bar player2-health">
                        <div class="health-fill" id="player2-health" style="width: 100%;"></div>
                    </div>
                </div>
                <div class="battle-arena" id="battle-arena">
                    <div class="player player1" id="player1"></div>
                    <div class="player player2" id="player2"></div>
                </div>
                <div class="controls">
                    <button id="start-battle" class="play-btn">Start Battle</button>
                    <button id="reset-battle" class="control-btn">Reset</button>
                </div>
                <div class="instructions">
                    <p><strong>Player 1:</strong> WASD to move, Space to attack</p>
                    <p><strong>Player 2:</strong> Arrow keys to move, Enter to attack</p>
                </div>
            </div>
        `;
        
        // Initialize Battle 1v1 game
        this.battle1v1Game = new Battle1v1Game();
    }
    
    loadPlatformerGame(container) {
        container.innerHTML = `
            <div class="platformer-game">
                <h3>Adventure Runner</h3>
                <div class="score-display">
                    <h3>Score: <span id="platformer-score">0</span></h3>
                    <h3>Coins: <span id="platformer-coins">0</span></h3>
                </div>
                <canvas class="platformer-canvas" id="platformer-canvas" width="600" height="400"></canvas>
                <div class="controls">
                    <button id="start-platformer" class="play-btn">Start Adventure</button>
                    <button id="pause-platformer" class="control-btn">Pause</button>
                </div>
                <div class="instructions">
                    <p>Use arrow keys to move and space to jump. Collect coins and avoid obstacles!</p>
                </div>
            </div>
        `;
        
        // Initialize Platformer game
        this.platformerGame = new PlatformerGame();
    }
    
    loadRacingGame(container) {
        container.innerHTML = `
            <div class="racing-game">
                <h3>Speed Racer</h3>
                <div class="score-display">
                    <h3>Score: <span id="racing-score">0</span></h3>
                    <h3>Speed: <span id="racing-speed">0</span> km/h</h3>
                </div>
                <div class="racing-track" id="racing-track">
                    <div class="car" id="racing-car"></div>
                </div>
                <div class="controls">
                    <button id="start-racing" class="play-btn">Start Race</button>
                    <button id="pause-racing" class="control-btn">Pause</button>
                </div>
                <div class="instructions">
                    <p>Use arrow keys to steer and avoid obstacles. Press space for boost!</p>
                </div>
            </div>
        `;
        
        // Initialize Racing game
        this.racingGame = new RacingGame();
    }
    
    loadPuzzleGame(container) {
        container.innerHTML = `
            <div class="puzzle-game">
                <h3>Block Puzzle Challenge</h3>
                <div class="score-display">
                    <h3>Score: <span id="puzzle-score">0</span></h3>
                    <h3>Moves: <span id="puzzle-moves">0</span></h3>
                </div>
                <div class="puzzle-board" id="puzzle-board"></div>
                <div class="controls">
                    <button id="start-puzzle" class="play-btn">Start Puzzle</button>
                    <button id="reset-puzzle" class="control-btn">New Game</button>
                </div>
                <div class="instructions">
                    <p>Click on blocks to match 3 or more in a row. Clear the board to win!</p>
                </div>
            </div>
        `;
        
        // Initialize Puzzle game
        this.puzzleGame = new PuzzleGame();
    }
    
    loadTowerDefenseGame(container) {
        container.innerHTML = `
            <div class="tower-defense-game">
                <h3>Tower Defense</h3>
                <div class="score-display">
                    <h3>Score: <span id="td-score">0</span></h3>
                    <h3>Lives: <span id="td-lives">20</span></h3>
                    <h3>Money: <span id="td-money">100</span></h3>
                </div>
                <div class="td-map" id="td-map"></div>
                <div class="controls">
                    <button id="start-td" class="play-btn">Start Defense</button>
                    <button id="pause-td" class="control-btn">Pause</button>
                </div>
                <div class="instructions">
                    <p>Click on the map to place towers. Defend against waves of enemies!</p>
                </div>
            </div>
        `;
        
        // Initialize Tower Defense game
        this.towerDefenseGame = new TowerDefenseGame();
    }
    
    loadSpaceShooterGame(container) {
        container.innerHTML = `
            <div class="space-shooter-game">
                <h3>Space Shooter</h3>
                <div class="score-display">
                    <h3>Score: <span id="space-score">0</span></h3>
                    <h3>Lives: <span id="space-lives">3</span></h3>
                    <h3>Level: <span id="space-level">1</span></h3>
                </div>
                <canvas class="space-canvas" id="space-canvas" width="600" height="400"></canvas>
                <div class="controls">
                    <button id="start-space" class="play-btn">Start Mission</button>
                    <button id="pause-space" class="control-btn">Pause</button>
                </div>
                <div class="instructions">
                    <p>Use arrow keys to move and space to shoot. Destroy enemy ships!</p>
                </div>
            </div>
        `;
        
        // Initialize Space Shooter game
        this.spaceShooterGame = new SpaceShooterGame();
    }
    
    loadFlappyBirdGame(container) {
        container.innerHTML = `
            <div class="flappy-game">
                <h3>Flappy Adventure</h3>
                <div class="score-display">
                    <h3>Score: <span id="flappy-score">0</span></h3>
                    <h3>High Score: <span id="flappy-high-score">0</span></h3>
                </div>
                <canvas class="flappy-canvas" id="flappy-canvas" width="400" height="600"></canvas>
                <div class="controls">
                    <button id="start-flappy" class="play-btn">Start Flying</button>
                    <button id="pause-flappy" class="control-btn">Pause</button>
                </div>
                <div class="instructions">
                    <p>Click or press space to flap. Navigate through pipes!</p>
                </div>
            </div>
        `;
        
        // Initialize Flappy Bird game
        this.flappyBirdGame = new FlappyBirdGame();
    }
    
    backToHub() {
        document.getElementById('game-container').classList.remove('active');
        document.getElementById('hub-screen').classList.add('active');
        
        // Stop current game
        if (this.currentGame) {
            this.stopCurrentGame();
        }
        
        this.currentGame = null;
        this.playSound('backToHub');
    }
    
    stopCurrentGame() {
        // Stop any running games
        if (this.tetrisGame) this.tetrisGame.stop();
        if (this.speedButtonGame) this.speedButtonGame.stop();
        if (this.fruitSliceGame) this.fruitSliceGame.stop();
        if (this.snakeGame) this.snakeGame.stop();
        if (this.battle1v1Game) this.battle1v1Game.stop();
        if (this.platformerGame) this.platformerGame.stop();
        if (this.racingGame) this.racingGame.stop();
        if (this.puzzleGame) this.puzzleGame.stop();
        if (this.towerDefenseGame) this.towerDefenseGame.stop();
        if (this.spaceShooterGame) this.spaceShooterGame.stop();
        if (this.flappyBirdGame) this.flappyBirdGame.stop();
    }
    
    togglePause() {
        // Implement pause functionality for current game
        this.playSound('pause');
    }
    
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const soundBtn = document.getElementById('sound-btn');
        soundBtn.textContent = this.soundEnabled ? '🔊' : '🔇';
        this.playSound('toggle');
    }
    
    playSound(type) {
        if (!this.soundEnabled || !this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        let frequency = 440;
        let duration = 0.2;
        
        switch(type) {
            case 'gameStart':
                frequency = 523.25; // C5
                duration = 0.3;
                break;
            case 'backToHub':
                frequency = 392; // G4
                duration = 0.2;
                break;
            case 'pause':
                frequency = 330; // E4
                duration = 0.1;
                break;
            case 'toggle':
                frequency = 440;
                duration = 0.1;
                break;
        }
        
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }
    
    updateCoinsDisplay() {
        document.querySelector('.coins').textContent = `💰 ${this.coins}`;
    }
    
    addCoins(amount) {
        this.coins += amount;
        this.updateCoinsDisplay();
    }
}

// Tetris Game Class
class TetrisGame {
    constructor() {
        this.board = Array(20).fill().map(() => Array(10).fill(0));
        this.score = 0;
        this.lines = 0;
        this.level = 1;
        this.gameRunning = false;
        this.currentPiece = null;
        this.nextPiece = null;
        
        this.pieces = [
            { shape: [[1,1,1,1]], color: '#ff6b6b' }, // I
            { shape: [[1,1],[1,1]], color: '#4ecdc4' }, // O
            { shape: [[0,1,0],[1,1,1]], color: '#45b7d1' }, // T
            { shape: [[0,1,1],[1,1,0]], color: '#96ceb4' }, // S
            { shape: [[1,1,0],[0,1,1]], color: '#feca57' }, // Z
            { shape: [[1,0,0],[1,1,1]], color: '#ff9ff3' }, // L
            { shape: [[0,0,1],[1,1,1]], color: '#54a0ff' }  // J
        ];
        
        this.bindEvents();
        this.spawnPiece();
        this.updateDisplay();
    }
    
    bindEvents() {
        document.getElementById('start-tetris').addEventListener('click', () => {
            this.startGame();
        });
        
        document.addEventListener('keydown', (e) => {
            if (!this.gameRunning) return;
            
            switch(e.key) {
                case 'ArrowLeft':
                    this.movePiece(-1, 0);
                    break;
                case 'ArrowRight':
                    this.movePiece(1, 0);
                    break;
                case 'ArrowDown':
                    this.movePiece(0, 1);
                    break;
                case 'ArrowUp':
                    this.rotatePiece();
                    break;
            }
        });
    }
    
    startGame() {
        this.gameRunning = true;
        this.gameLoop();
    }
    
    spawnPiece() {
        this.currentPiece = {
            shape: this.pieces[Math.floor(Math.random() * this.pieces.length)],
            x: 4,
            y: 0
        };
        
        this.nextPiece = this.pieces[Math.floor(Math.random() * this.pieces.length)];
        this.updateNextPiece();
    }
    
    movePiece(dx, dy) {
        if (this.canMove(this.currentPiece, dx, dy)) {
            this.currentPiece.x += dx;
            this.currentPiece.y += dy;
            this.updateDisplay();
        } else if (dy > 0) {
            this.placePiece();
        }
    }
    
    rotatePiece() {
        const rotated = this.rotateMatrix(this.currentPiece.shape.shape);
        if (this.canMove({...this.currentPiece, shape: {shape: rotated}}, 0, 0)) {
            this.currentPiece.shape.shape = rotated;
            this.updateDisplay();
        }
    }
    
    rotateMatrix(matrix) {
        return matrix[0].map((_, i) => matrix.map(row => row[i])).reverse();
    }
    
    canMove(piece, dx, dy) {
        const newX = piece.x + dx;
        const newY = piece.y + dy;
        
        for (let y = 0; y < piece.shape.shape.length; y++) {
            for (let x = 0; x < piece.shape.shape[y].length; x++) {
                if (piece.shape.shape[y][x]) {
                    const boardX = newX + x;
                    const boardY = newY + y;
                    
                    if (boardX < 0 || boardX >= 10 || boardY >= 20 || 
                        (boardY >= 0 && this.board[boardY][boardX])) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
    
    placePiece() {
        for (let y = 0; y < this.currentPiece.shape.shape.length; y++) {
            for (let x = 0; x < this.currentPiece.shape.shape[y].length; x++) {
                if (this.currentPiece.shape.shape[y][x]) {
                    const boardX = this.currentPiece.x + x;
                    const boardY = this.currentPiece.y + y;
                    
                    if (boardY >= 0) {
                        this.board[boardY][boardX] = this.currentPiece.shape.color;
                    }
                }
            }
        }
        
        this.clearLines();
        this.spawnPiece();
        
        if (!this.canMove(this.currentPiece, 0, 0)) {
            this.gameOver();
        }
    }
    
    clearLines() {
        let linesCleared = 0;
        
        for (let y = 19; y >= 0; y--) {
            if (this.board[y].every(cell => cell !== 0)) {
                this.board.splice(y, 1);
                this.board.unshift(Array(10).fill(0));
                linesCleared++;
                y++; // Check the same row again
            }
        }
        
        if (linesCleared > 0) {
            this.lines += linesCleared;
            this.score += linesCleared * 100 * this.level;
            this.level = Math.floor(this.lines / 10) + 1;
            this.updateScore();
        }
    }
    
    updateDisplay() {
        const boardElement = document.getElementById('tetris-board');
        boardElement.innerHTML = '';
        
        // Draw board
        for (let y = 0; y < 20; y++) {
            for (let x = 0; x < 10; x++) {
                const cell = document.createElement('div');
                cell.className = 'tetris-cell';
                if (this.board[y][x]) {
                    cell.style.background = this.board[y][x];
                    cell.classList.add('filled');
                }
                boardElement.appendChild(cell);
            }
        }
        
        // Draw current piece
        if (this.currentPiece) {
            for (let y = 0; y < this.currentPiece.shape.shape.length; y++) {
                for (let x = 0; x < this.currentPiece.shape.shape[y].length; x++) {
                    if (this.currentPiece.shape.shape[y][x]) {
                        const boardX = this.currentPiece.x + x;
                        const boardY = this.currentPiece.y + y;
                        
                        if (boardY >= 0 && boardY < 20 && boardX >= 0 && boardX < 10) {
                            const cellIndex = boardY * 10 + boardX;
                            const cell = boardElement.children[cellIndex];
                            if (cell) {
                                cell.style.background = this.currentPiece.shape.color;
                                cell.classList.add('filled');
                            }
                        }
                    }
                }
            }
        }
    }
    
    updateNextPiece() {
        const nextElement = document.getElementById('next-piece');
        nextElement.innerHTML = '';
        
        if (this.nextPiece) {
            for (let y = 0; y < this.nextPiece.shape.length; y++) {
                for (let x = 0; x < this.nextPiece.shape[y].length; x++) {
                    if (this.nextPiece.shape[y][x]) {
                        const cell = document.createElement('div');
                        cell.style.background = this.nextPiece.color;
                        cell.style.width = '20px';
                        cell.style.height = '20px';
                        cell.style.border = '1px solid #ccc';
                        nextElement.appendChild(cell);
                    }
                }
            }
        }
    }
    
    updateScore() {
        document.getElementById('tetris-score').textContent = this.score;
        document.getElementById('tetris-lines').textContent = this.lines;
        document.getElementById('tetris-level').textContent = this.level;
    }
    
    gameLoop() {
        if (this.gameRunning) {
            this.movePiece(0, 1);
            setTimeout(() => this.gameLoop(), 1000 / this.level);
        }
    }
    
    gameOver() {
        this.gameRunning = false;
        alert(`Game Over! Score: ${this.score}`);
    }
    
    stop() {
        this.gameRunning = false;
    }
}

// Speed Button Game Class
class SpeedButtonGame {
    constructor() {
        this.score = 0;
        this.timeLeft = 30;
        this.gameRunning = false;
        this.buttonElement = document.getElementById('speed-button');
        
        this.bindEvents();
    }
    
    bindEvents() {
        document.getElementById('start-speed').addEventListener('click', () => {
            this.startGame();
        });
        
        this.buttonElement.addEventListener('click', () => {
            if (this.gameRunning) {
                this.score++;
                this.updateScore();
                this.playClickSound();
            }
        });
    }
    
    startGame() {
        this.score = 0;
        this.timeLeft = 30;
        this.gameRunning = true;
        this.updateScore();
        this.startTimer();
    }
    
    startTimer() {
        const timer = setInterval(() => {
            this.timeLeft--;
            document.getElementById('speed-time').textContent = this.timeLeft;
            
            if (this.timeLeft <= 0) {
                clearInterval(timer);
                this.gameOver();
            }
        }, 1000);
    }
    
    updateScore() {
        document.getElementById('speed-score').textContent = this.score;
    }
    
    playClickSound() {
        if (window.gameHub && window.gameHub.soundEnabled) {
            const audioContext = window.gameHub.audioContext;
            if (audioContext) {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                oscillator.type = 'square';
                
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
            }
        }
    }
    
    gameOver() {
        this.gameRunning = false;
        alert(`Time's up! Final score: ${this.score}`);
    }
    
    stop() {
        this.gameRunning = false;
    }
}

// Fruit Slice Game Class
class FruitSliceGame {
    constructor() {
        this.score = 0;
        this.lives = 3;
        this.gameRunning = false;
        this.fruits = [];
        this.gameArea = document.getElementById('fruit-game');
        
        this.fruitEmojis = ['🍎', '🍊', '🍌', '🍇', '🍓', '🥝', '🍑', '🍒'];
        this.bombEmoji = '💣';
        
        this.bindEvents();
    }
    
    bindEvents() {
        document.getElementById('start-fruit').addEventListener('click', () => {
            this.startGame();
        });
        
        this.gameArea.addEventListener('click', (e) => {
            if (e.target.classList.contains('fruit')) {
                this.sliceFruit(e.target);
            } else if (e.target.classList.contains('bomb')) {
                this.hitBomb();
            }
        });
    }
    
    startGame() {
        this.score = 0;
        this.lives = 3;
        this.gameRunning = true;
        this.updateScore();
        this.spawnFruits();
    }
    
    spawnFruits() {
        if (!this.gameRunning) return;
        
        const fruit = document.createElement('div');
        fruit.className = 'fruit';
        fruit.textContent = Math.random() < 0.8 ? 
            this.fruitEmojis[Math.floor(Math.random() * this.fruitEmojis.length)] : 
            this.bombEmoji;
        
        if (fruit.textContent === this.bombEmoji) {
            fruit.classList.add('bomb');
        }
        
        fruit.style.left = Math.random() * 80 + '%';
        fruit.style.top = '100%';
        fruit.style.fontSize = (Math.random() * 20 + 20) + 'px';
        
        this.gameArea.appendChild(fruit);
        
        // Animate fruit falling
        const fallSpeed = Math.random() * 2000 + 1000;
        fruit.style.transition = `top ${fallSpeed}ms linear`;
        fruit.style.top = '-50px';
        
        // Remove fruit after animation
        setTimeout(() => {
            if (fruit.parentNode) {
                fruit.parentNode.removeChild(fruit);
                if (!fruit.classList.contains('bomb') && !fruit.classList.contains('sliced')) {
                    this.loseLife();
                }
            }
        }, fallSpeed);
        
        // Spawn next fruit
        setTimeout(() => this.spawnFruits(), Math.random() * 1000 + 500);
    }
    
    sliceFruit(fruit) {
        if (fruit.classList.contains('sliced')) return;
        
        fruit.classList.add('sliced');
        fruit.style.transform = 'scale(1.5) rotate(180deg)';
        fruit.style.opacity = '0.5';
        
        this.score += 10;
        this.updateScore();
        
        setTimeout(() => {
            if (fruit.parentNode) {
                fruit.parentNode.removeChild(fruit);
            }
        }, 200);
    }
    
    hitBomb() {
        this.lives--;
        this.updateScore();
        
        if (this.lives <= 0) {
            this.gameOver();
        }
    }
    
    loseLife() {
        this.lives--;
        this.updateScore();
        
        if (this.lives <= 0) {
            this.gameOver();
        }
    }
    
    updateScore() {
        document.getElementById('fruit-score').textContent = this.score;
        document.getElementById('fruit-lives').textContent = this.lives;
    }
    
    gameOver() {
        this.gameRunning = false;
        alert(`Game Over! Final score: ${this.score}`);
    }
    
    stop() {
        this.gameRunning = false;
    }
}

// Painting Game Class
class PaintingGame {
    constructor() {
        this.canvas = document.getElementById('painting-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.isDrawing = false;
        this.currentColor = '#ff0000';
        this.brushSize = 5;
        
        this.bindEvents();
        this.setupCanvas();
    }
    
    bindEvents() {
        // Color palette
        document.querySelectorAll('.color-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentColor = e.target.dataset.color;
            });
        });
        
        // Canvas events
        this.canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
        this.canvas.addEventListener('mousemove', (e) => this.draw(e));
        this.canvas.addEventListener('mouseup', () => this.stopDrawing());
        this.canvas.addEventListener('mouseout', () => this.stopDrawing());
        
        // Control buttons
        document.getElementById('clear-canvas').addEventListener('click', () => {
            this.clearCanvas();
        });
        
        document.getElementById('save-painting').addEventListener('click', () => {
            this.savePainting();
        });
    }
    
    setupCanvas() {
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    startDrawing(e) {
        this.isDrawing = true;
        this.ctx.beginPath();
        this.ctx.moveTo(e.offsetX, e.offsetY);
    }
    
    draw(e) {
        if (!this.isDrawing) return;
        
        this.ctx.strokeStyle = this.currentColor;
        this.ctx.lineWidth = this.brushSize;
        this.ctx.lineTo(e.offsetX, e.offsetY);
        this.ctx.stroke();
    }
    
    stopDrawing() {
        this.isDrawing = false;
    }
    
    clearCanvas() {
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    savePainting() {
        const link = document.createElement('a');
        link.download = 'my-painting.png';
        link.href = this.canvas.toDataURL();
        link.click();
    }
}

// Memory Game Class
class MemoryGame {
    constructor() {
        this.cards = [];
        this.flippedCards = [];
        this.matches = 0;
        this.moves = 0;
        this.gameRunning = false;
        
        this.symbols = ['🐱', '🐶', '🐰', '🐸', '🐧', '🦁', '🐼', '🐨'];
        this.gameContainer = document.getElementById('memory-game');
        
        this.bindEvents();
        this.createCards();
    }
    
    bindEvents() {
        document.getElementById('start-memory').addEventListener('click', () => {
            this.startGame();
        });
        
        document.getElementById('reset-memory').addEventListener('click', () => {
            this.resetGame();
        });
    }
    
    createCards() {
        this.gameContainer.innerHTML = '';
        this.cards = [];
        
        // Create pairs of cards
        const cardSymbols = [...this.symbols, ...this.symbols];
        cardSymbols.sort(() => Math.random() - 0.5);
        
        cardSymbols.forEach((symbol, index) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.dataset.symbol = symbol;
            card.dataset.index = index;
            card.addEventListener('click', () => this.flipCard(card));
            
            this.gameContainer.appendChild(card);
            this.cards.push(card);
        });
    }
    
    startGame() {
        this.gameRunning = true;
        this.moves = 0;
        this.matches = 0;
        this.updateScore();
    }
    
    flipCard(card) {
        if (!this.gameRunning || card.classList.contains('flipped') || this.flippedCards.length >= 2) {
            return;
        }
        
        card.classList.add('flipped');
        card.textContent = card.dataset.symbol;
        this.flippedCards.push(card);
        
        if (this.flippedCards.length === 2) {
            this.moves++;
            this.updateScore();
            
            setTimeout(() => {
                this.checkMatch();
            }, 1000);
        }
    }
    
    checkMatch() {
        const [card1, card2] = this.flippedCards;
        
        if (card1.dataset.symbol === card2.dataset.symbol) {
            this.matches++;
            card1.style.background = '#90EE90';
            card2.style.background = '#90EE90';
            
            if (this.matches === 8) {
                this.gameWin();
            }
        } else {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.textContent = '';
            card2.textContent = '';
        }
        
        this.flippedCards = [];
    }
    
    updateScore() {
        document.getElementById('memory-moves').textContent = this.moves;
        document.getElementById('memory-matches').textContent = this.matches;
    }
    
    gameWin() {
        this.gameRunning = false;
        alert(`Congratulations! You won in ${this.moves} moves!`);
    }
    
    resetGame() {
        this.createCards();
        this.startGame();
    }
}

// Snake Game Class
class SnakeGame {
    constructor() {
        this.canvas = document.getElementById('snake-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.gridSize = 20;
        this.tileCount = this.canvas.width / this.gridSize;
        
        this.snake = [{x: 10, y: 10}];
        this.food = {};
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.highScore = localStorage.getItem('snakeHighScore') || 0;
        this.gameRunning = false;
        
        this.bindEvents();
        this.generateFood();
        this.updateScore();
    }
    
    bindEvents() {
        document.getElementById('start-snake').addEventListener('click', () => {
            this.startGame();
        });
        
        document.addEventListener('keydown', (e) => {
            if (!this.gameRunning) return;
            
            switch(e.key) {
                case 'ArrowUp':
                    if (this.dy !== 1) {
                        this.dx = 0;
                        this.dy = -1;
                    }
                    break;
                case 'ArrowDown':
                    if (this.dy !== -1) {
                        this.dx = 0;
                        this.dy = 1;
                    }
                    break;
                case 'ArrowLeft':
                    if (this.dx !== 1) {
                        this.dx = -1;
                        this.dy = 0;
                    }
                    break;
                case 'ArrowRight':
                    if (this.dx !== -1) {
                        this.dx = 1;
                        this.dy = 0;
                    }
                    break;
            }
        });
    }
    
    startGame() {
        this.snake = [{x: 10, y: 10}];
        this.dx = 0;
        this.dy = 0;
        this.score = 0;
        this.gameRunning = true;
        this.generateFood();
        this.updateScore();
        this.gameLoop();
    }
    
    gameLoop() {
        if (!this.gameRunning) return;
        
        this.clearCanvas();
        this.moveSnake();
        this.drawSnake();
        this.drawFood();
        
        setTimeout(() => this.gameLoop(), 150);
    }
    
    clearCanvas() {
        this.ctx.fillStyle = '#2d3748';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    moveSnake() {
        const head = {x: this.snake[0].x + this.dx, y: this.snake[0].y + this.dy};
        
        // Check wall collision
        if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
            this.gameOver();
            return;
        }
        
        // Check self collision
        if (this.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            this.gameOver();
            return;
        }
        
        this.snake.unshift(head);
        
        // Check food collision
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            this.updateScore();
            this.generateFood();
        } else {
            this.snake.pop();
        }
    }
    
    drawSnake() {
        this.ctx.fillStyle = '#4ecdc4';
        this.snake.forEach(segment => {
            this.ctx.fillRect(segment.x * this.gridSize, segment.y * this.gridSize, this.gridSize - 2, this.gridSize - 2);
        });
    }
    
    drawFood() {
        this.ctx.fillStyle = '#ff6b6b';
        this.ctx.fillRect(this.food.x * this.gridSize, this.food.y * this.gridSize, this.gridSize - 2, this.gridSize - 2);
    }
    
    generateFood() {
        this.food = {
            x: Math.floor(Math.random() * this.tileCount),
            y: Math.floor(Math.random() * this.tileCount)
        };
        
        // Make sure food doesn't spawn on snake
        while (this.snake.some(segment => segment.x === this.food.x && segment.y === this.food.y)) {
            this.food = {
                x: Math.floor(Math.random() * this.tileCount),
                y: Math.floor(Math.random() * this.tileCount)
            };
        }
    }
    
    updateScore() {
        document.getElementById('snake-score').textContent = this.score;
        document.getElementById('snake-high-score').textContent = this.highScore;
    }
    
    gameOver() {
        this.gameRunning = false;
        
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('snakeHighScore', this.highScore);
            this.updateScore();
        }
        
        alert(`Game Over! Score: ${this.score}`);
    }
    
    stop() {
        this.gameRunning = false;
    }
}

// Battle 1v1 Game Class
class Battle1v1Game {
    constructor() {
        this.player1 = { x: 50, y: 180, health: 100, speed: 3 };
        this.player2 = { x: 550, y: 180, health: 100, speed: 3 };
        this.gameRunning = false;
        this.weapons = [];
        this.keys = {};
        
        this.bindEvents();
        this.updateDisplay();
    }
    
    bindEvents() {
        document.getElementById('start-battle').addEventListener('click', () => {
            this.startGame();
        });
        
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }
    
    startGame() {
        this.gameRunning = true;
        this.gameLoop();
    }
    
    gameLoop() {
        if (!this.gameRunning) return;
        
        this.handleInput();
        this.updateDisplay();
        this.spawnWeapons();
        
        setTimeout(() => this.gameLoop(), 16);
    }
    
    handleInput() {
        // Player 1 controls (WASD)
        if (this.keys['w'] && this.player1.y > 0) this.player1.y -= this.player1.speed;
        if (this.keys['s'] && this.player1.y < 360) this.player1.y += this.player1.speed;
        if (this.keys['a'] && this.player1.x > 0) this.player1.x -= this.player1.speed;
        if (this.keys['d'] && this.player1.x < 560) this.player1.x += this.player1.speed;
        if (this.keys[' ']) this.attack(this.player1, this.player2);
        
        // Player 2 controls (Arrow keys)
        if (this.keys['ArrowUp'] && this.player2.y > 0) this.player2.y -= this.player2.speed;
        if (this.keys['ArrowDown'] && this.player2.y < 360) this.player2.y += this.player2.speed;
        if (this.keys['ArrowLeft'] && this.player2.x > 0) this.player2.x -= this.player2.speed;
        if (this.keys['ArrowRight'] && this.player2.x < 560) this.player2.x += this.player2.speed;
        if (this.keys['Enter']) this.attack(this.player2, this.player1);
    }
    
    attack(attacker, target) {
        const distance = Math.sqrt(
            Math.pow(attacker.x - target.x, 2) + Math.pow(attacker.y - target.y, 2)
        );
        
        if (distance < 60) {
            target.health -= 10;
            this.updateHealthBars();
            
            if (target.health <= 0) {
                this.gameOver(attacker === this.player1 ? 'Player 1' : 'Player 2');
            }
        }
    }
    
    spawnWeapons() {
        if (Math.random() < 0.01) {
            this.weapons.push({
                x: Math.random() * 560,
                y: Math.random() * 360,
                collected: false
            });
        }
    }
    
    updateDisplay() {
        const player1El = document.getElementById('player1');
        const player2El = document.getElementById('player2');
        
        if (player1El && player2El) {
            player1El.style.left = this.player1.x + 'px';
            player1El.style.top = this.player1.y + 'px';
            player2El.style.left = this.player2.x + 'px';
            player2El.style.top = this.player2.y + 'px';
        }
        
        // Update weapons
        const arena = document.getElementById('battle-arena');
        if (arena) {
            arena.querySelectorAll('.weapon').forEach(w => w.remove());
            
            this.weapons.forEach((weapon, index) => {
                if (!weapon.collected) {
                    const weaponEl = document.createElement('div');
                    weaponEl.className = 'weapon';
                    weaponEl.style.left = weapon.x + 'px';
                    weaponEl.style.top = weapon.y + 'px';
                    arena.appendChild(weaponEl);
                }
            });
        }
    }
    
    updateHealthBars() {
        document.getElementById('player1-health').style.width = this.player1.health + '%';
        document.getElementById('player2-health').style.width = this.player2.health + '%';
    }
    
    gameOver(winner) {
        this.gameRunning = false;
        alert(`${winner} wins!`);
    }
    
    stop() {
        this.gameRunning = false;
    }
}

// Platformer Game Class
class PlatformerGame {
    constructor() {
        this.canvas = document.getElementById('platformer-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.player = { x: 50, y: 300, width: 30, height: 30, vx: 0, vy: 0, onGround: false };
        this.platforms = [
            { x: 0, y: 370, width: 200, height: 30 },
            { x: 250, y: 320, width: 150, height: 30 },
            { x: 450, y: 270, width: 150, height: 30 },
            { x: 100, y: 200, width: 100, height: 30 },
            { x: 300, y: 150, width: 100, height: 30 },
            { x: 500, y: 100, width: 100, height: 30 }
        ];
        this.coins = [
            { x: 100, y: 350, collected: false },
            { x: 300, y: 300, collected: false },
            { x: 500, y: 250, collected: false },
            { x: 150, y: 180, collected: false },
            { x: 350, y: 130, collected: false },
            { x: 550, y: 80, collected: false }
        ];
        this.score = 0;
        this.coinsCollected = 0;
        this.gameRunning = false;
        this.keys = {};
        
        this.bindEvents();
        this.gameLoop();
    }
    
    bindEvents() {
        document.getElementById('start-platformer').addEventListener('click', () => {
            this.startGame();
        });
        
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }
    
    startGame() {
        this.gameRunning = true;
        this.score = 0;
        this.coinsCollected = 0;
        this.player = { x: 50, y: 300, width: 30, height: 30, vx: 0, vy: 0, onGround: false };
        this.coins.forEach(coin => coin.collected = false);
        this.updateScore();
    }
    
    gameLoop() {
        this.clearCanvas();
        
        if (this.gameRunning) {
            this.handleInput();
            this.updatePhysics();
            this.checkCollisions();
        }
        
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
    
    handleInput() {
        if (this.keys['ArrowLeft']) this.player.vx = -5;
        else if (this.keys['ArrowRight']) this.player.vx = 5;
        else this.player.vx *= 0.8;
        
        if (this.keys[' '] && this.player.onGround) {
            this.player.vy = -12;
            this.player.onGround = false;
        }
    }
    
    updatePhysics() {
        this.player.x += this.player.vx;
        this.player.y += this.player.vy;
        this.player.vy += 0.5; // gravity
        
        // Keep player in bounds
        if (this.player.x < 0) this.player.x = 0;
        if (this.player.x > this.canvas.width - this.player.width) {
            this.player.x = this.canvas.width - this.player.width;
        }
    }
    
    checkCollisions() {
        // Platform collisions
        this.player.onGround = false;
        this.platforms.forEach(platform => {
            if (this.player.x < platform.x + platform.width &&
                this.player.x + this.player.width > platform.x &&
                this.player.y < platform.y + platform.height &&
                this.player.y + this.player.height > platform.y) {
                
                if (this.player.vy > 0) {
                    this.player.y = platform.y - this.player.height;
                    this.player.vy = 0;
                    this.player.onGround = true;
                }
            }
        });
        
        // Ground collision
        if (this.player.y > this.canvas.height - this.player.height) {
            this.player.y = this.canvas.height - this.player.height;
            this.player.vy = 0;
            this.player.onGround = true;
        }
        
        // Coin collisions
        this.coins.forEach(coin => {
            if (!coin.collected &&
                this.player.x < coin.x + 20 &&
                this.player.x + this.player.width > coin.x &&
                this.player.y < coin.y + 20 &&
                this.player.y + this.player.height > coin.y) {
                
                coin.collected = true;
                this.coinsCollected++;
                this.score += 100;
                this.updateScore();
            }
        });
        
        // Check win condition
        if (this.coinsCollected === this.coins.length) {
            this.gameWin();
        }
    }
    
    draw() {
        // Draw platforms
        this.platforms.forEach(platform => {
            this.ctx.fillStyle = '#8b4513';
            this.ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        });
        
        // Draw coins
        this.coins.forEach(coin => {
            if (!coin.collected) {
                this.ctx.fillStyle = '#feca57';
                this.ctx.beginPath();
                this.ctx.arc(coin.x + 10, coin.y + 10, 10, 0, Math.PI * 2);
                this.ctx.fill();
            }
        });
        
        // Draw player
        this.ctx.fillStyle = '#ff6b6b';
        this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);
    }
    
    clearCanvas() {
        this.ctx.fillStyle = '#87ceeb';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    updateScore() {
        document.getElementById('platformer-score').textContent = this.score;
        document.getElementById('platformer-coins').textContent = this.coinsCollected;
    }
    
    gameWin() {
        this.gameRunning = false;
        alert(`Congratulations! You collected all coins! Score: ${this.score}`);
    }
    
    stop() {
        this.gameRunning = false;
    }
}

// Racing Game Class
class RacingGame {
    constructor() {
        this.car = { x: 200, y: 250, width: 30, height: 50, speed: 0, maxSpeed: 8 };
        this.obstacles = [];
        this.roadLines = [];
        this.score = 0;
        this.gameRunning = false;
        this.keys = {};
        
        this.bindEvents();
        this.createRoadLines();
        this.gameLoop();
    }
    
    bindEvents() {
        document.getElementById('start-racing').addEventListener('click', () => {
            this.startGame();
        });
        
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }
    
    startGame() {
        this.gameRunning = true;
        this.score = 0;
        this.car.speed = 0;
        this.obstacles = [];
        this.updateScore();
    }
    
    createRoadLines() {
        for (let i = 0; i < 20; i++) {
            this.roadLines.push({
                x: 200,
                y: i * 20,
                width: 4,
                height: 20
            });
        }
    }
    
    gameLoop() {
        if (this.gameRunning) {
            this.handleInput();
            this.updatePhysics();
            this.spawnObstacles();
            this.updateRoadLines();
            this.checkCollisions();
        }
        
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
    
    handleInput() {
        if (this.keys['ArrowLeft'] && this.car.x > 50) this.car.x -= 5;
        if (this.keys['ArrowRight'] && this.car.x < 350) this.car.x += 5;
        if (this.keys['ArrowUp']) this.car.speed = Math.min(this.car.speed + 0.2, this.car.maxSpeed);
        if (this.keys['ArrowDown']) this.car.speed = Math.max(this.car.speed - 0.2, 0);
        if (this.keys[' ']) this.car.speed = Math.min(this.car.speed + 0.5, this.car.maxSpeed + 2);
    }
    
    updatePhysics() {
        this.car.speed *= 0.98; // friction
        this.score += Math.floor(this.car.speed);
        this.updateScore();
    }
    
    spawnObstacles() {
        if (Math.random() < 0.02) {
            this.obstacles.push({
                x: Math.random() * 300 + 50,
                y: -50,
                width: 40,
                height: 40,
                speed: 3 + Math.random() * 2
            });
        }
    }
    
    updateRoadLines() {
        this.roadLines.forEach(line => {
            line.y += this.car.speed;
            if (line.y > 300) line.y = -20;
        });
    }
    
    checkCollisions() {
        this.obstacles.forEach((obstacle, index) => {
            obstacle.y += obstacle.speed;
            
            if (this.car.x < obstacle.x + obstacle.width &&
                this.car.x + this.car.width > obstacle.x &&
                this.car.y < obstacle.y + obstacle.height &&
                this.car.y + this.car.height > obstacle.y) {
                
                this.gameOver();
            }
            
            if (obstacle.y > 300) {
                this.obstacles.splice(index, 1);
            }
        });
    }
    
    draw() {
        const track = document.getElementById('racing-track');
        if (!track) return;
        
        track.innerHTML = '';
        
        // Draw road lines
        this.roadLines.forEach(line => {
            const lineEl = document.createElement('div');
            lineEl.className = 'road-line';
            lineEl.style.left = line.x + 'px';
            lineEl.style.top = line.y + 'px';
            track.appendChild(lineEl);
        });
        
        // Draw obstacles
        this.obstacles.forEach(obstacle => {
            const obstacleEl = document.createElement('div');
            obstacleEl.className = 'obstacle';
            obstacleEl.style.left = obstacle.x + 'px';
            obstacleEl.style.top = obstacle.y + 'px';
            track.appendChild(obstacleEl);
        });
        
        // Draw car
        const carEl = document.getElementById('racing-car');
        if (carEl) {
            carEl.style.left = this.car.x + 'px';
            carEl.style.top = this.car.y + 'px';
        }
    }
    
    updateScore() {
        document.getElementById('racing-score').textContent = this.score;
        document.getElementById('racing-speed').textContent = Math.floor(this.car.speed * 10);
    }
    
    gameOver() {
        this.gameRunning = false;
        alert(`Game Over! Final Score: ${this.score}`);
    }
    
    stop() {
        this.gameRunning = false;
    }
}

// Puzzle Game Class
class PuzzleGame {
    constructor() {
        this.board = Array(6).fill().map(() => Array(6).fill(0));
        this.score = 0;
        this.moves = 0;
        this.gameRunning = false;
        this.colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
        
        this.bindEvents();
        this.generateBoard();
        this.updateDisplay();
    }
    
    bindEvents() {
        document.getElementById('start-puzzle').addEventListener('click', () => {
            this.startGame();
        });
        
        document.getElementById('reset-puzzle').addEventListener('click', () => {
            this.resetGame();
        });
    }
    
    startGame() {
        this.gameRunning = true;
        this.score = 0;
        this.moves = 0;
        this.generateBoard();
        this.updateDisplay();
        this.updateScore();
    }
    
    resetGame() {
        this.startGame();
    }
    
    generateBoard() {
        for (let y = 0; y < 6; y++) {
            for (let x = 0; x < 6; x++) {
                this.board[y][x] = Math.floor(Math.random() * this.colors.length) + 1;
            }
        }
    }
    
    updateDisplay() {
        const boardEl = document.getElementById('puzzle-board');
        if (!boardEl) return;
        
        boardEl.innerHTML = '';
        
        for (let y = 0; y < 6; y++) {
            for (let x = 0; x < 6; x++) {
                const cell = document.createElement('div');
                cell.className = 'puzzle-cell';
                cell.style.background = this.colors[this.board[y][x] - 1];
                cell.dataset.x = x;
                cell.dataset.y = y;
                cell.addEventListener('click', () => this.handleCellClick(x, y));
                boardEl.appendChild(cell);
            }
        }
    }
    
    handleCellClick(x, y) {
        if (!this.gameRunning) return;
        
        this.moves++;
        this.findMatches(x, y);
        this.updateScore();
        
        if (this.isBoardEmpty()) {
            this.gameWin();
        }
    }
    
    findMatches(x, y) {
        const color = this.board[y][x];
        const matches = [];
        const visited = Array(6).fill().map(() => Array(6).fill(false));
        
        this.dfs(x, y, color, matches, visited);
        
        if (matches.length >= 3) {
            matches.forEach(([mx, my]) => {
                this.board[my][mx] = 0;
            });
            
            this.score += matches.length * 10;
            this.dropBlocks();
            this.updateDisplay();
            
            // Check for more matches after dropping
            setTimeout(() => this.checkForMoreMatches(), 100);
        }
    }
    
    dfs(x, y, color, matches, visited) {
        if (x < 0 || x >= 6 || y < 0 || y >= 6 || visited[y][x] || this.board[y][x] !== color) {
            return;
        }
        
        visited[y][x] = true;
        matches.push([x, y]);
        
        this.dfs(x + 1, y, color, matches, visited);
        this.dfs(x - 1, y, color, matches, visited);
        this.dfs(x, y + 1, color, matches, visited);
        this.dfs(x, y - 1, color, matches, visited);
    }
    
    dropBlocks() {
        for (let x = 0; x < 6; x++) {
            let writePos = 5;
            for (let y = 5; y >= 0; y--) {
                if (this.board[y][x] !== 0) {
                    this.board[writePos][x] = this.board[y][x];
                    if (writePos !== y) {
                        this.board[y][x] = 0;
                    }
                    writePos--;
                }
            }
        }
    }
    
    checkForMoreMatches() {
        let foundMatches = false;
        
        for (let y = 0; y < 6; y++) {
            for (let x = 0; x < 6; x++) {
                if (this.board[y][x] !== 0) {
                    const matches = [];
                    const visited = Array(6).fill().map(() => Array(6).fill(false));
                    this.dfs(x, y, this.board[y][x], matches, visited);
                    
                    if (matches.length >= 3) {
                        matches.forEach(([mx, my]) => {
                            this.board[my][mx] = 0;
                        });
                        foundMatches = true;
                        this.score += matches.length * 10;
                    }
                }
            }
        }
        
        if (foundMatches) {
            this.dropBlocks();
            this.updateDisplay();
            setTimeout(() => this.checkForMoreMatches(), 100);
        }
    }
    
    isBoardEmpty() {
        for (let y = 0; y < 6; y++) {
            for (let x = 0; x < 6; x++) {
                if (this.board[y][x] !== 0) return false;
            }
        }
        return true;
    }
    
    updateScore() {
        document.getElementById('puzzle-score').textContent = this.score;
        document.getElementById('puzzle-moves').textContent = this.moves;
    }
    
    gameWin() {
        this.gameRunning = false;
        alert(`Congratulations! You cleared the board in ${this.moves} moves! Score: ${this.score}`);
    }
    
    stop() {
        this.gameRunning = false;
    }
}

// Tower Defense Game Class
class TowerDefenseGame {
    constructor() {
        this.map = document.getElementById('td-map');
        this.towers = [];
        this.enemies = [];
        this.projectiles = [];
        this.score = 0;
        this.lives = 20;
        this.money = 100;
        this.gameRunning = false;
        this.wave = 1;
        this.enemySpawnTimer = 0;
        
        this.bindEvents();
        this.createPath();
        this.gameLoop();
    }
    
    bindEvents() {
        document.getElementById('start-td').addEventListener('click', () => {
            this.startGame();
        });
        
        this.map.addEventListener('click', (e) => {
            if (this.gameRunning && this.money >= 20) {
                const rect = this.map.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                if (!this.isOnPath(x, y) && !this.hasTowerAt(x, y)) {
                    this.placeTower(x, y);
                }
            }
        });
    }
    
    startGame() {
        this.gameRunning = true;
        this.score = 0;
        this.lives = 20;
        this.money = 100;
        this.wave = 1;
        this.towers = [];
        this.enemies = [];
        this.projectiles = [];
        this.updateScore();
    }
    
    createPath() {
        // Create a simple path from left to right
        const path = document.createElement('div');
        path.className = 'path';
        path.style.left = '0px';
        path.style.top = '200px';
        path.style.width = '500px';
        path.style.height = '20px';
        this.map.appendChild(path);
    }
    
    isOnPath(x, y) {
        return y >= 200 && y <= 220 && x >= 0 && x <= 500;
    }
    
    hasTowerAt(x, y) {
        return this.towers.some(tower => 
            Math.abs(tower.x - x) < 30 && Math.abs(tower.y - y) < 30
        );
    }
    
    placeTower(x, y) {
        this.towers.push({ x, y, range: 80, damage: 20, cooldown: 0 });
        this.money -= 20;
        this.updateScore();
    }
    
    gameLoop() {
        if (this.gameRunning) {
            this.spawnEnemies();
            this.updateEnemies();
            this.updateTowers();
            this.updateProjectiles();
            this.checkCollisions();
        }
        
        requestAnimationFrame(() => this.gameLoop());
    }
    
    spawnEnemies() {
        this.enemySpawnTimer++;
        if (this.enemySpawnTimer >= 60) {
            this.enemies.push({
                x: -20,
                y: 210,
                health: 50 + this.wave * 10,
                maxHealth: 50 + this.wave * 10,
                speed: 1 + this.wave * 0.1,
                reward: 10
            });
            this.enemySpawnTimer = 0;
        }
    }
    
    updateEnemies() {
        this.enemies.forEach((enemy, index) => {
            enemy.x += enemy.speed;
            
            if (enemy.x > 520) {
                this.lives--;
                this.enemies.splice(index, 1);
                this.updateScore();
                
                if (this.lives <= 0) {
                    this.gameOver();
                }
            }
        });
    }
    
    updateTowers() {
        this.towers.forEach(tower => {
            tower.cooldown--;
            
            if (tower.cooldown <= 0) {
                const target = this.findNearestEnemy(tower);
                if (target) {
                    this.shootProjectile(tower, target);
                    tower.cooldown = 30;
                }
            }
        });
    }
    
    findNearestEnemy(tower) {
        let nearest = null;
        let nearestDistance = tower.range;
        
        this.enemies.forEach(enemy => {
            const distance = Math.sqrt(
                Math.pow(tower.x - enemy.x, 2) + Math.pow(tower.y - enemy.y, 2)
            );
            
            if (distance < nearestDistance) {
                nearest = enemy;
                nearestDistance = distance;
            }
        });
        
        return nearest;
    }
    
    shootProjectile(tower, target) {
        this.projectiles.push({
            x: tower.x,
            y: tower.y,
            targetX: target.x,
            targetY: target.y,
            damage: tower.damage,
            speed: 5
        });
    }
    
    updateProjectiles() {
        this.projectiles.forEach((projectile, index) => {
            const dx = projectile.targetX - projectile.x;
            const dy = projectile.targetY - projectile.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 5) {
                // Hit target
                this.enemies.forEach((enemy, enemyIndex) => {
                    if (Math.abs(enemy.x - projectile.targetX) < 10 && 
                        Math.abs(enemy.y - projectile.targetY) < 10) {
                        enemy.health -= projectile.damage;
                        
                        if (enemy.health <= 0) {
                            this.score += enemy.reward;
                            this.money += enemy.reward;
                            this.enemies.splice(enemyIndex, 1);
                        }
                    }
                });
                
                this.projectiles.splice(index, 1);
            } else {
                projectile.x += (dx / distance) * projectile.speed;
                projectile.y += (dy / distance) * projectile.speed;
            }
        });
    }
    
    checkCollisions() {
        // Update display
        this.updateDisplay();
    }
    
    updateDisplay() {
        this.map.innerHTML = '';
        
        // Draw path
        this.createPath();
        
        // Draw towers
        this.towers.forEach(tower => {
            const towerEl = document.createElement('div');
            towerEl.className = 'tower';
            towerEl.style.left = tower.x + 'px';
            towerEl.style.top = tower.y + 'px';
            this.map.appendChild(towerEl);
        });
        
        // Draw enemies
        this.enemies.forEach(enemy => {
            const enemyEl = document.createElement('div');
            enemyEl.className = 'enemy';
            enemyEl.style.left = enemy.x + 'px';
            enemyEl.style.top = enemy.y + 'px';
            this.map.appendChild(enemyEl);
        });
        
        // Draw projectiles
        this.projectiles.forEach(projectile => {
            const projectileEl = document.createElement('div');
            projectileEl.className = 'projectile';
            projectileEl.style.left = projectile.x + 'px';
            projectileEl.style.top = projectile.y + 'px';
            this.map.appendChild(projectileEl);
        });
    }
    
    updateScore() {
        document.getElementById('td-score').textContent = this.score;
        document.getElementById('td-lives').textContent = this.lives;
        document.getElementById('td-money').textContent = this.money;
    }
    
    gameOver() {
        this.gameRunning = false;
        alert(`Game Over! Final Score: ${this.score}`);
    }
    
    stop() {
        this.gameRunning = false;
    }
}

// Space Shooter Game Class
class SpaceShooterGame {
    constructor() {
        this.canvas = document.getElementById('space-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.spaceship = { x: 280, y: 350, width: 40, height: 30, speed: 5 };
        this.bullets = [];
        this.enemies = [];
        this.explosions = [];
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.gameRunning = false;
        this.keys = {};
        
        this.bindEvents();
        this.gameLoop();
    }
    
    bindEvents() {
        document.getElementById('start-space').addEventListener('click', () => {
            this.startGame();
        });
        
        document.addEventListener('keydown', (e) => {
            this.keys[e.key] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key] = false;
        });
    }
    
    startGame() {
        this.gameRunning = true;
        this.score = 0;
        this.lives = 3;
        this.level = 1;
        this.bullets = [];
        this.enemies = [];
        this.explosions = [];
        this.updateScore();
    }
    
    gameLoop() {
        this.clearCanvas();
        
        if (this.gameRunning) {
            this.handleInput();
            this.updateBullets();
            this.spawnEnemies();
            this.updateEnemies();
            this.updateExplosions();
            this.checkCollisions();
        }
        
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
    
    handleInput() {
        if (this.keys['ArrowLeft'] && this.spaceship.x > 0) {
            this.spaceship.x -= this.spaceship.speed;
        }
        if (this.keys['ArrowRight'] && this.spaceship.x < this.canvas.width - this.spaceship.width) {
            this.spaceship.x += this.spaceship.speed;
        }
        if (this.keys['ArrowUp'] && this.spaceship.y > 0) {
            this.spaceship.y -= this.spaceship.speed;
        }
        if (this.keys['ArrowDown'] && this.spaceship.y < this.canvas.height - this.spaceship.height) {
            this.spaceship.y += this.spaceship.speed;
        }
        if (this.keys[' ']) {
            this.shoot();
        }
    }
    
    shoot() {
        this.bullets.push({
            x: this.spaceship.x + this.spaceship.width / 2,
            y: this.spaceship.y,
            width: 3,
            height: 10,
            speed: 7
        });
    }
    
    updateBullets() {
        this.bullets.forEach((bullet, index) => {
            bullet.y -= bullet.speed;
            
            if (bullet.y < 0) {
                this.bullets.splice(index, 1);
            }
        });
    }
    
    spawnEnemies() {
        if (Math.random() < 0.02 + this.level * 0.005) {
            this.enemies.push({
                x: Math.random() * (this.canvas.width - 30),
                y: -25,
                width: 30,
                height: 25,
                speed: 2 + this.level * 0.5,
                health: 1
            });
        }
    }
    
    updateEnemies() {
        this.enemies.forEach((enemy, index) => {
            enemy.y += enemy.speed;
            
            if (enemy.y > this.canvas.height) {
                this.enemies.splice(index, 1);
            }
        });
    }
    
    updateExplosions() {
        this.explosions.forEach((explosion, index) => {
            explosion.timer--;
            
            if (explosion.timer <= 0) {
                this.explosions.splice(index, 1);
            }
        });
    }
    
    checkCollisions() {
        // Bullet vs Enemy
        this.bullets.forEach((bullet, bulletIndex) => {
            this.enemies.forEach((enemy, enemyIndex) => {
                if (bullet.x < enemy.x + enemy.width &&
                    bullet.x + bullet.width > enemy.x &&
                    bullet.y < enemy.y + enemy.height &&
                    bullet.y + bullet.height > enemy.y) {
                    
                    this.bullets.splice(bulletIndex, 1);
                    this.enemies.splice(enemyIndex, 1);
                    this.score += 10;
                    this.createExplosion(enemy.x, enemy.y);
                    this.updateScore();
                }
            });
        });
        
        // Enemy vs Spaceship
        this.enemies.forEach((enemy, index) => {
            if (enemy.x < this.spaceship.x + this.spaceship.width &&
                enemy.x + enemy.width > this.spaceship.x &&
                enemy.y < this.spaceship.y + this.spaceship.height &&
                enemy.y + enemy.height > this.spaceship.y) {
                
                this.enemies.splice(index, 1);
                this.lives--;
                this.createExplosion(this.spaceship.x, this.spaceship.y);
                this.updateScore();
                
                if (this.lives <= 0) {
                    this.gameOver();
                }
            }
        });
        
        // Level progression
        if (this.score > 0 && this.score % 100 === 0) {
            this.level++;
            this.updateScore();
        }
    }
    
    createExplosion(x, y) {
        this.explosions.push({
            x: x,
            y: y,
            timer: 30
        });
    }
    
    draw() {
        // Draw spaceship
        this.ctx.fillStyle = '#4ecdc4';
        this.ctx.fillRect(this.spaceship.x, this.spaceship.y, this.spaceship.width, this.spaceship.height);
        
        // Draw bullets
        this.ctx.fillStyle = '#feca57';
        this.bullets.forEach(bullet => {
            this.ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        });
        
        // Draw enemies
        this.ctx.fillStyle = '#ff6b6b';
        this.enemies.forEach(enemy => {
            this.ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
        });
        
        // Draw explosions
        this.explosions.forEach(explosion => {
            const alpha = explosion.timer / 30;
            this.ctx.fillStyle = `rgba(255, 107, 107, ${alpha})`;
            this.ctx.beginPath();
            this.ctx.arc(explosion.x, explosion.y, 20 * alpha, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }
    
    clearCanvas() {
        this.ctx.fillStyle = '#0f0f23';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    updateScore() {
        document.getElementById('space-score').textContent = this.score;
        document.getElementById('space-lives').textContent = this.lives;
        document.getElementById('space-level').textContent = this.level;
    }
    
    gameOver() {
        this.gameRunning = false;
        alert(`Game Over! Final Score: ${this.score}`);
    }
    
    stop() {
        this.gameRunning = false;
    }
}

// Flappy Bird Game Class
class FlappyBirdGame {
    constructor() {
        this.canvas = document.getElementById('flappy-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.bird = { x: 50, y: 250, width: 30, height: 30, vy: 0 };
        this.pipes = [];
        this.score = 0;
        this.highScore = localStorage.getItem('flappyHighScore') || 0;
        this.gameRunning = false;
        
        this.bindEvents();
        this.gameLoop();
    }
    
    bindEvents() {
        document.getElementById('start-flappy').addEventListener('click', () => {
            this.startGame();
        });
        
        this.canvas.addEventListener('click', () => {
            this.flap();
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === ' ') {
                this.flap();
            }
        });
    }
    
    startGame() {
        this.gameRunning = true;
        this.score = 0;
        this.bird = { x: 50, y: 250, width: 30, height: 30, vy: 0 };
        this.pipes = [];
        this.updateScore();
    }
    
    flap() {
        if (this.gameRunning) {
            this.bird.vy = -8;
        }
    }
    
    gameLoop() {
        this.clearCanvas();
        
        if (this.gameRunning) {
            this.updateBird();
            this.spawnPipes();
            this.updatePipes();
            this.checkCollisions();
        }
        
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
    
    updateBird() {
        this.bird.vy += 0.5; // gravity
        this.bird.y += this.bird.vy;
    }
    
    spawnPipes() {
        if (this.pipes.length === 0 || this.pipes[this.pipes.length - 1].x < 200) {
            const gap = 150;
            const topHeight = Math.random() * 200 + 100;
            
            this.pipes.push({
                x: this.canvas.width,
                topHeight: topHeight,
                bottomHeight: this.canvas.height - topHeight - gap,
                width: 50,
                passed: false
            });
        }
    }
    
    updatePipes() {
        this.pipes.forEach((pipe, index) => {
            pipe.x -= 2;
            
            if (!pipe.passed && pipe.x + pipe.width < this.bird.x) {
                pipe.passed = true;
                this.score++;
                this.updateScore();
            }
            
            if (pipe.x + pipe.width < 0) {
                this.pipes.splice(index, 1);
            }
        });
    }
    
    checkCollisions() {
        // Ground collision
        if (this.bird.y + this.bird.height > this.canvas.height) {
            this.gameOver();
        }
        
        // Ceiling collision
        if (this.bird.y < 0) {
            this.gameOver();
        }
        
        // Pipe collision
        this.pipes.forEach(pipe => {
            if (this.bird.x < pipe.x + pipe.width &&
                this.bird.x + this.bird.width > pipe.x) {
                
                if (this.bird.y < pipe.topHeight ||
                    this.bird.y + this.bird.height > this.canvas.height - pipe.bottomHeight) {
                    this.gameOver();
                }
            }
        });
    }
    
    draw() {
        // Draw bird
        this.ctx.fillStyle = '#feca57';
        this.ctx.fillRect(this.bird.x, this.bird.y, this.bird.width, this.bird.height);
        
        // Draw pipes
        this.ctx.fillStyle = '#228b22';
        this.pipes.forEach(pipe => {
            // Top pipe
            this.ctx.fillRect(pipe.x, 0, pipe.width, pipe.topHeight);
            // Bottom pipe
            this.ctx.fillRect(pipe.x, this.canvas.height - pipe.bottomHeight, pipe.width, pipe.bottomHeight);
        });
    }
    
    clearCanvas() {
        this.ctx.fillStyle = '#87ceeb';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    updateScore() {
        document.getElementById('flappy-score').textContent = this.score;
        document.getElementById('flappy-high-score').textContent = this.highScore;
    }
    
    gameOver() {
        this.gameRunning = false;
        
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('flappyHighScore', this.highScore);
            this.updateScore();
        }
        
        alert(`Game Over! Score: ${this.score}`);
    }
    
    stop() {
        this.gameRunning = false;
    }
}

// Initialize GameHub when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.gameHub = new GameHub();
});
