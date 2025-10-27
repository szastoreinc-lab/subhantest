class ButtonGame {
    constructor() {
        this.score = 0;
        this.timeLeft = 30;
        this.level = 1;
        this.buttonsClicked = 0;
        this.gameRunning = false;
        this.gameTimer = null;
        this.buttonSpawnTimer = null;
        this.buttonCount = 0;
        this.maxButtons = 5;
        
        this.initializeElements();
        this.bindEvents();
    }
    
    initializeElements() {
        this.startScreen = document.getElementById('start-screen');
        this.playScreen = document.getElementById('play-screen');
        this.gameOverScreen = document.getElementById('game-over-screen');
        this.gameArea = document.getElementById('game-area');
        this.startBtn = document.getElementById('start-btn');
        this.restartBtn = document.getElementById('restart-btn');
        
        this.scoreElement = document.getElementById('score');
        this.timerElement = document.getElementById('timer');
        this.levelElement = document.getElementById('level');
        this.finalScoreElement = document.getElementById('final-score');
        this.finalLevelElement = document.getElementById('final-level');
        this.buttonsClickedElement = document.getElementById('buttons-clicked');
    }
    
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.restartBtn.addEventListener('click', () => this.restartGame());
    }
    
    startGame() {
        this.resetGame();
        this.showScreen('play-screen');
        this.gameRunning = true;
        this.startTimer();
        this.spawnButtons();
    }
    
    restartGame() {
        this.startGame();
    }
    
    resetGame() {
        this.score = 0;
        this.timeLeft = 30;
        this.level = 1;
        this.buttonsClicked = 0;
        this.buttonCount = 0;
        this.maxButtons = 5;
        this.updateUI();
        this.clearGameArea();
    }
    
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
    
    startTimer() {
        this.gameTimer = setInterval(() => {
            this.timeLeft--;
            this.updateUI();
            
            if (this.timeLeft <= 0) {
                this.endGame();
            }
        }, 1000);
    }
    
    spawnButtons() {
        if (!this.gameRunning) return;
        
        if (this.buttonCount < this.maxButtons) {
            this.createButton();
            this.buttonCount++;
        }
        
        // Spawn buttons more frequently as level increases
        const spawnDelay = Math.max(500, 2000 - (this.level * 200));
        this.buttonSpawnTimer = setTimeout(() => {
            this.spawnButtons();
        }, spawnDelay);
    }
    
    createButton() {
        const button = document.createElement('button');
        button.className = 'game-button';
        button.textContent = '+1';
        
        // Random position within game area
        const gameAreaRect = this.gameArea.getBoundingClientRect();
        const buttonSize = 60 + (this.level * 5); // Buttons get smaller as level increases
        const maxX = this.gameArea.offsetWidth - buttonSize;
        const maxY = this.gameArea.offsetHeight - buttonSize;
        
        const x = Math.random() * maxX;
        const y = Math.random() * maxY;
        
        button.style.width = buttonSize + 'px';
        button.style.height = buttonSize + 'px';
        button.style.left = x + 'px';
        button.style.top = y + 'px';
        
        // Button disappears after a certain time
        const buttonLifetime = Math.max(1000, 3000 - (this.level * 200));
        setTimeout(() => {
            if (button.parentNode) {
                button.remove();
                this.buttonCount--;
            }
        }, buttonLifetime);
        
        // Click event
        button.addEventListener('click', () => this.clickButton(button));
        
        this.gameArea.appendChild(button);
    }
    
    clickButton(button) {
        if (!this.gameRunning) return;
        
        // Add explosion effect
        button.classList.add('clicked');
        
        // Update score and stats
        this.score += this.level; // Higher levels give more points
        this.buttonsClicked++;
        this.buttonCount--;
        
        // Check for level up
        if (this.buttonsClicked % 10 === 0) {
            this.levelUp();
        }
        
        this.updateUI();
        
        // Remove button after animation
        setTimeout(() => {
            if (button.parentNode) {
                button.remove();
            }
        }, 300);
    }
    
    levelUp() {
        this.level++;
        this.maxButtons = Math.min(8, 5 + Math.floor(this.level / 2)); // More buttons as level increases
        this.updateUI();
        
        // Show level up effect
        this.showLevelUpEffect();
    }
    
    showLevelUpEffect() {
        const effect = document.createElement('div');
        effect.textContent = `Level ${this.level}!`;
        effect.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 2rem;
            font-weight: bold;
            color: #667eea;
            z-index: 1000;
            animation: fadeInOut 2s ease-out forwards;
        `;
        
        // Add CSS animation
        if (!document.getElementById('level-up-animation')) {
            const style = document.createElement('style');
            style.id = 'level-up-animation';
            style.textContent = `
                @keyframes fadeInOut {
                    0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
                    50% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
                    100% { opacity: 0; transform: translate(-50%, -50%) scale(1); }
                }
            `;
            document.head.appendChild(style);
        }
        
        this.gameArea.appendChild(effect);
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.remove();
            }
        }, 2000);
    }
    
    updateUI() {
        this.scoreElement.textContent = this.score;
        this.timerElement.textContent = this.timeLeft;
        this.levelElement.textContent = this.level;
    }
    
    clearGameArea() {
        this.gameArea.innerHTML = '';
    }
    
    endGame() {
        this.gameRunning = false;
        clearInterval(this.gameTimer);
        clearTimeout(this.buttonSpawnTimer);
        this.clearGameArea();
        
        // Update final stats
        this.finalScoreElement.textContent = this.score;
        this.finalLevelElement.textContent = this.level;
        this.buttonsClickedElement.textContent = this.buttonsClicked;
        
        this.showScreen('game-over-screen');
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new ButtonGame();
});
