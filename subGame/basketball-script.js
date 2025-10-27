class BasketballGame {
    constructor() {
        this.score = 0;
        this.shots = 0;
        this.level = 1;
        this.gameRunning = false;
        this.isAiming = false;
        this.isShooting = false;
        this.basketball = null;
        this.trajectoryLine = null;
        this.powerBar = null;
        this.power = 0;
        this.maxPower = 100;
        this.powerDirection = 1;
        this.hoop = null;
        this.shootingLine = null;
        
        this.initializeElements();
        this.bindEvents();
        this.setupBasketball();
    }
    
    initializeElements() {
        this.startScreen = document.getElementById('start-screen');
        this.playScreen = document.getElementById('play-screen');
        this.gameOverScreen = document.getElementById('game-over-screen');
        this.gameArea = document.getElementById('game-area');
        this.startBtn = document.getElementById('start-btn');
        this.restartBtn = document.getElementById('restart-btn');
        
        this.scoreElement = document.getElementById('score');
        this.shotsElement = document.getElementById('shots');
        this.accuracyElement = document.getElementById('accuracy');
        this.levelElement = document.getElementById('level');
        this.finalScoreElement = document.getElementById('final-score');
        this.finalShotsElement = document.getElementById('final-shots');
        this.finalAccuracyElement = document.getElementById('final-accuracy');
        this.finalLevelElement = document.getElementById('final-level');
        
        this.basketball = document.getElementById('basketball');
        this.hoop = document.getElementById('hoop');
        this.shootingLine = document.getElementById('shooting-line');
        this.powerBar = document.getElementById('power-bar');
    }
    
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.restartBtn.addEventListener('click', () => this.restartGame());
        
        // Basketball shooting events
        this.basketball.addEventListener('mousedown', (e) => this.startAiming(e));
        this.basketball.addEventListener('mousemove', (e) => this.updateAiming(e));
        this.basketball.addEventListener('mouseup', (e) => this.shoot(e));
        this.basketball.addEventListener('mouseleave', () => this.cancelAiming());
        
        // Touch events for mobile
        this.basketball.addEventListener('touchstart', (e) => this.startAiming(e));
        this.basketball.addEventListener('touchmove', (e) => this.updateAiming(e));
        this.basketball.addEventListener('touchend', (e) => this.shoot(e));
    }
    
    setupBasketball() {
        // Position basketball at shooting line
        const shootingLineRect = this.shootingLine.getBoundingClientRect();
        const gameAreaRect = this.gameArea.getBoundingClientRect();
        
        this.basketball.style.left = (shootingLineRect.left - gameAreaRect.left + shootingLineRect.width / 2 - 20) + 'px';
        this.basketball.style.bottom = '50px';
    }
    
    startGame() {
        this.resetGame();
        this.showScreen('play-screen');
        this.gameRunning = true;
        this.startPowerMeter();
    }
    
    restartGame() {
        this.startGame();
    }
    
    resetGame() {
        this.score = 0;
        this.shots = 0;
        this.level = 1;
        this.isAiming = false;
        this.isShooting = false;
        this.power = 0;
        this.updateUI();
        this.setupBasketball();
        this.clearTrajectory();
    }
    
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
    
    startPowerMeter() {
        if (!this.gameRunning) return;
        
        const updatePower = () => {
            if (!this.gameRunning || this.isAiming || this.isShooting) {
                setTimeout(updatePower, 50);
                return;
            }
            
            this.power += this.powerDirection * 2;
            if (this.power >= this.maxPower) {
                this.power = this.maxPower;
                this.powerDirection = -1;
            } else if (this.power <= 0) {
                this.power = 0;
                this.powerDirection = 1;
            }
            
            this.powerBar.style.width = this.power + '%';
            setTimeout(updatePower, 50);
        };
        
        updatePower();
    }
    
    startAiming(e) {
        if (!this.gameRunning || this.isShooting) return;
        
        e.preventDefault();
        this.isAiming = true;
        this.basketball.style.cursor = 'grabbing';
        this.createTrajectory();
    }
    
    updateAiming(e) {
        if (!this.isAiming) return;
        
        e.preventDefault();
        const rect = this.gameArea.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Update trajectory line
        this.updateTrajectory(x, y);
    }
    
    shoot(e) {
        if (!this.isAiming || this.isShooting) return;
        
        e.preventDefault();
        this.isAiming = false;
        this.isShooting = true;
        this.basketball.style.cursor = 'default';
        
        const rect = this.gameArea.getBoundingClientRect();
        const targetX = e.clientX - rect.left;
        const targetY = e.clientY - rect.top;
        
        this.performShot(targetX, targetY);
        this.clearTrajectory();
    }
    
    cancelAiming() {
        if (!this.isAiming) return;
        
        this.isAiming = false;
        this.basketball.style.cursor = 'pointer';
        this.clearTrajectory();
    }
    
    createTrajectory() {
        if (this.trajectoryLine) {
            this.trajectoryLine.remove();
        }
        
        this.trajectoryLine = document.createElement('div');
        this.trajectoryLine.className = 'trajectory-line';
        this.gameArea.appendChild(this.trajectoryLine);
    }
    
    updateTrajectory(targetX, targetY) {
        if (!this.trajectoryLine) return;
        
        const basketballRect = this.basketball.getBoundingClientRect();
        const gameAreaRect = this.gameArea.getBoundingClientRect();
        
        const startX = basketballRect.left - gameAreaRect.left + basketballRect.width / 2;
        const startY = basketballRect.top - gameAreaRect.top + basketballRect.height / 2;
        
        const distance = Math.sqrt(Math.pow(targetX - startX, 2) + Math.pow(targetY - startY, 2));
        const angle = Math.atan2(targetY - startY, targetX - startX);
        
        this.trajectoryLine.style.left = startX + 'px';
        this.trajectoryLine.style.top = startY + 'px';
        this.trajectoryLine.style.width = Math.min(distance, 200) + 'px';
        this.trajectoryLine.style.transform = `rotate(${angle}rad)`;
        this.trajectoryLine.classList.add('show');
    }
    
    clearTrajectory() {
        if (this.trajectoryLine) {
            this.trajectoryLine.remove();
            this.trajectoryLine = null;
        }
    }
    
    performShot(targetX, targetY) {
        this.shots++;
        this.basketball.classList.add('shooting');
        
        const basketballRect = this.basketball.getBoundingClientRect();
        const gameAreaRect = this.gameArea.getBoundingClientRect();
        
        const startX = basketballRect.left - gameAreaRect.left;
        const startY = basketballRect.top - gameAreaRect.top;
        
        // Calculate trajectory
        const deltaX = targetX - startX;
        const deltaY = targetY - startY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        
        // Apply power multiplier
        const powerMultiplier = this.power / this.maxPower;
        const finalDistance = distance * (0.5 + powerMultiplier * 1.5);
        
        // Animate basketball
        const animationDuration = 1000 + (powerMultiplier * 500);
        
        this.basketball.style.transition = `all ${animationDuration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
        this.basketball.style.left = (startX + deltaX * (finalDistance / distance)) + 'px';
        this.basketball.style.bottom = (gameAreaRect.height - startY - deltaY * (finalDistance / distance)) + 'px';
        
        // Check if shot goes through hoop
        setTimeout(() => {
            this.checkShot();
        }, animationDuration);
    }
    
    checkShot() {
        const basketballRect = this.basketball.getBoundingClientRect();
        const hoopRect = this.hoop.getBoundingClientRect();
        const gameAreaRect = this.gameArea.getBoundingClientRect();
        
        // Convert to game area coordinates
        const ballX = basketballRect.left - gameAreaRect.left + basketballRect.width / 2;
        const ballY = basketballRect.top - gameAreaRect.top + basketballRect.height / 2;
        const hoopX = hoopRect.left - gameAreaRect.left + hoopRect.width / 2;
        const hoopY = hoopRect.top - gameAreaRect.top + hoopRect.height / 2;
        
        // Check if ball is within hoop bounds
        const distance = Math.sqrt(Math.pow(ballX - hoopX, 2) + Math.pow(ballY - hoopY, 2));
        const hoopRadius = 40; // Half of rim width
        
        if (distance < hoopRadius) {
            this.scoreShot();
        } else {
            this.missShot();
        }
        
        // Reset basketball position
        setTimeout(() => {
            this.resetBasketball();
        }, 1000);
    }
    
    scoreShot() {
        this.score += this.level * 10; // Higher levels give more points
        this.showScoreEffect('+10');
        this.basketball.classList.add('scored');
        
        // Check for level up
        if (this.score > 0 && this.score % 50 === 0) {
            this.levelUp();
        }
        
        this.updateUI();
    }
    
    missShot() {
        this.showScoreEffect('MISS');
        this.updateUI();
    }
    
    showScoreEffect(text) {
        const effect = document.createElement('div');
        effect.className = 'score-effect';
        effect.textContent = text;
        
        const basketballRect = this.basketball.getBoundingClientRect();
        const gameAreaRect = this.gameArea.getBoundingClientRect();
        
        effect.style.left = (basketballRect.left - gameAreaRect.left) + 'px';
        effect.style.top = (basketballRect.top - gameAreaRect.top) + 'px';
        
        this.gameArea.appendChild(effect);
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.remove();
            }
        }, 1000);
    }
    
    levelUp() {
        this.level++;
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
        
        this.gameArea.appendChild(effect);
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.remove();
            }
        }, 2000);
    }
    
    resetBasketball() {
        this.basketball.classList.remove('shooting', 'scored');
        this.basketball.style.transition = 'all 0.3s ease';
        this.setupBasketball();
        this.isShooting = false;
    }
    
    updateUI() {
        this.scoreElement.textContent = this.score;
        this.shotsElement.textContent = this.shots;
        this.levelElement.textContent = this.level;
        
        const accuracy = this.shots > 0 ? Math.round((this.score / (this.shots * 10)) * 100) : 0;
        this.accuracyElement.textContent = accuracy + '%';
    }
    
    endGame() {
        this.gameRunning = false;
        
        // Update final stats
        this.finalScoreElement.textContent = this.score;
        this.finalShotsElement.textContent = this.shots;
        this.finalLevelElement.textContent = this.level;
        
        const accuracy = this.shots > 0 ? Math.round((this.score / (this.shots * 10)) * 100) : 0;
        this.finalAccuracyElement.textContent = accuracy + '%';
        
        this.showScreen('game-over-screen');
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new BasketballGame();
});
