class BuildingBlocksGame {
    constructor() {
        this.gridWidth = 12;
        this.gridHeight = 20;
        this.score = 0;
        this.lines = 0;
        this.level = 1;
        this.blocksPlaced = 0;
        this.gameRunning = false;
        this.isPaused = false;
        this.currentBlock = null;
        this.nextBlock = null;
        this.grid = [];
        this.gameLoop = null;
        this.dropSpeed = 1000; // milliseconds
        this.lastDropTime = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.powerUps = [];
        this.specialEffects = [];
        this.particles = [];
        this.scoreMultiplier = 1;
        this.soundEnabled = true;
        this.musicEnabled = true;
        this.backgroundMusic = null;
        this.musicGainNode = null;
        
        // Animal sounds mapping
        this.animalSounds = {
            'CAT': 'meow',
            'DOG': 'woof',
            'BIRD': 'chirp',
            'FISH': 'bubble',
            'BUNNY': 'squeak',
            'ELEPHANT': 'trumpet',
            'LION': 'roar',
            'TIGER': 'growl',
            'PANDA': 'chomp',
            'MONKEY': 'ooh',
            'PENGUIN': 'honk',
            'OWL': 'hoot',
            'FROG': 'ribbit',
            'BUTTERFLY': 'flutter',
            'SNAIL': 'slither',
            'TURTLE': 'snap',
            'DOLPHIN': 'click',
            'KOALA': 'grunt',
            'GIRAFFE': 'hum',
            'ZEBRA': 'neigh',
            'UNICORN': 'magic',
            'DRAGON': 'roar',
            'PHOENIX': 'screech',
            'MAGNETIC_FOX': 'yip'
        };
        
        this.blockTypes = [
            // Animal Shapes
            {
                name: 'CAT',
                shape: [
                    [1, 1, 1],
                    [1, 0, 1],
                    [1, 1, 1]
                ],
                color: 'orange'
            },
            {
                name: 'DOG',
                shape: [
                    [1, 1],
                    [1, 1],
                    [1, 0]
                ],
                color: 'brown'
            },
            {
                name: 'BIRD',
                shape: [
                    [0, 1, 0],
                    [1, 1, 1],
                    [0, 1, 0]
                ],
                color: 'yellow'
            },
            {
                name: 'FISH',
                shape: [
                    [0, 1, 1],
                    [1, 1, 0]
                ],
                color: 'blue'
            },
            {
                name: 'BUNNY',
                shape: [
                    [1, 0, 1],
                    [1, 1, 1]
                ],
                color: 'pink'
            },
            {
                name: 'ELEPHANT',
                shape: [
                    [1, 0, 0],
                    [1, 1, 1],
                    [1, 1, 1]
                ],
                color: 'gray'
            },
            {
                name: 'LION',
                shape: [
                    [0, 0, 1],
                    [1, 1, 1],
                    [1, 1, 1]
                ],
                color: 'gold'
            },
            {
                name: 'TIGER',
                shape: [
                    [1, 1, 1, 1]
                ],
                color: 'orange'
            },
            {
                name: 'PANDA',
                shape: [
                    [1, 1],
                    [1, 1]
                ],
                color: 'black'
            },
            {
                name: 'MONKEY',
                shape: [
                    [0, 1, 1],
                    [1, 1, 0]
                ],
                color: 'brown'
            },
            {
                name: 'PENGUIN',
                shape: [
                    [1, 0, 0],
                    [1, 1, 1]
                ],
                color: 'black'
            },
            {
                name: 'OWL',
                shape: [
                    [0, 0, 1],
                    [1, 1, 1]
                ],
                color: 'purple'
            },
            {
                name: 'FROG',
                shape: [
                    [1, 1, 1],
                    [0, 1, 0]
                ],
                color: 'green'
            },
            {
                name: 'BUTTERFLY',
                shape: [
                    [1, 0, 1],
                    [1, 1, 1],
                    [1, 0, 1]
                ],
                color: 'magenta'
            },
            {
                name: 'SNAIL',
                shape: [
                    [1, 1],
                    [1, 0]
                ],
                color: 'yellow'
            },
            {
                name: 'TURTLE',
                shape: [
                    [1, 1, 1],
                    [1, 1, 1]
                ],
                color: 'green'
            },
            {
                name: 'DOLPHIN',
                shape: [
                    [0, 1, 1],
                    [1, 1, 0]
                ],
                color: 'blue'
            },
            {
                name: 'KOALA',
                shape: [
                    [1, 0, 1],
                    [1, 1, 1]
                ],
                color: 'gray'
            },
            {
                name: 'GIRAFFE',
                shape: [
                    [1, 0, 0],
                    [1, 0, 0],
                    [1, 1, 1]
                ],
                color: 'yellow'
            },
            {
                name: 'ZEBRA',
                shape: [
                    [1, 1, 1],
                    [0, 1, 0],
                    [1, 1, 1]
                ],
                color: 'black'
            },
            // Special Power-up Animals
            {
                name: 'UNICORN',
                shape: [
                    [1]
                ],
                color: 'rainbow',
                special: 'rainbow'
            },
            {
                name: 'DRAGON',
                shape: [
                    [1, 1],
                    [1, 1]
                ],
                color: 'fire',
                special: 'bomb'
            },
            {
                name: 'PHOENIX',
                shape: [
                    [1, 1, 1]
                ],
                color: 'fire',
                special: 'laser'
            },
            {
                name: 'MAGNETIC_FOX',
                shape: [
                    [1, 1]
                ],
                color: 'silver',
                special: 'magnet'
            }
        ];
        
        this.initializeElements();
        this.bindEvents();
        this.initializeGrid();
        this.createBackgroundEffects();
        this.initializeAudioContext();
        this.createFloatingAnimals();
    }
    
    initializeAudioContext() {
        // Audio context will be created on first user interaction
        this.audioContext = null;
        this.audioContextInitialized = false;
    }
    
    ensureAudioContext() {
        if (!this.audioContextInitialized) {
            try {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
                this.audioContextInitialized = true;
                console.log('Audio context initialized');
            } catch (e) {
                console.log('Web Audio API not supported:', e);
                this.soundEnabled = false;
                return false;
            }
        }
        return true;
    }
    
    playAnimalSound(animalName) {
        console.log('Playing sound for:', animalName, 'Sound enabled:', this.soundEnabled);
        
        if (!this.soundEnabled) {
            console.log('Sound disabled, skipping');
            return;
        }
        
        // Ensure audio context is initialized
        if (!this.ensureAudioContext()) {
            console.log('Failed to initialize audio context');
            return;
        }
        
        const soundType = this.animalSounds[animalName];
        if (!soundType) {
            console.log('No sound type found for:', animalName);
            return;
        }
        
        console.log('Generating sound:', soundType);
        try {
            this.generateSound(soundType);
        } catch (e) {
            console.log('Sound generation failed:', e);
        }
    }
    
    generateSound(soundType) {
        console.log('generateSound called with:', soundType, 'Audio context state:', this.audioContext.state);
        
        // Resume audio context if suspended (required by some browsers)
        if (this.audioContext.state === 'suspended') {
            console.log('Resuming suspended audio context');
            this.audioContext.resume().then(() => {
                console.log('Audio context resumed, playing sound');
                this.playSoundPattern(soundType);
            }).catch(e => {
                console.log('Failed to resume audio context:', e);
            });
        } else {
            console.log('Audio context ready, playing sound directly');
            this.playSoundPattern(soundType);
        }
    }
    
    playSoundPattern(soundType) {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        // Different sound patterns for different animals
        const soundPatterns = {
            'meow': { frequency: 800, duration: 0.3, type: 'sine' },
            'woof': { frequency: 200, duration: 0.4, type: 'sawtooth' },
            'chirp': { frequency: 1200, duration: 0.2, type: 'sine' },
            'bubble': { frequency: 400, duration: 0.5, type: 'triangle' },
            'squeak': { frequency: 1000, duration: 0.15, type: 'square' },
            'trumpet': { frequency: 300, duration: 0.8, type: 'sawtooth' },
            'roar': { frequency: 150, duration: 1.0, type: 'sawtooth' },
            'growl': { frequency: 180, duration: 0.6, type: 'sawtooth' },
            'chomp': { frequency: 600, duration: 0.25, type: 'square' },
            'ooh': { frequency: 500, duration: 0.3, type: 'sine' },
            'honk': { frequency: 350, duration: 0.4, type: 'square' },
            'hoot': { frequency: 400, duration: 0.5, type: 'sine' },
            'ribbit': { frequency: 300, duration: 0.3, type: 'triangle' },
            'flutter': { frequency: 800, duration: 0.2, type: 'sine' },
            'slither': { frequency: 200, duration: 0.6, type: 'triangle' },
            'snap': { frequency: 700, duration: 0.1, type: 'square' },
            'click': { frequency: 1000, duration: 0.1, type: 'sine' },
            'grunt': { frequency: 250, duration: 0.4, type: 'sawtooth' },
            'hum': { frequency: 150, duration: 0.7, type: 'sine' },
            'neigh': { frequency: 400, duration: 0.6, type: 'sawtooth' },
            'magic': { frequency: 600, duration: 0.8, type: 'sine' },
            'screech': { frequency: 1000, duration: 0.3, type: 'sawtooth' },
            'yip': { frequency: 800, duration: 0.2, type: 'square' }
        };
        
        const pattern = soundPatterns[soundType];
        if (!pattern) return;
        
        oscillator.type = pattern.type;
        oscillator.frequency.setValueAtTime(pattern.frequency, this.audioContext.currentTime);
        
        // Add some variation to make it more interesting
        oscillator.frequency.exponentialRampToValueAtTime(
            pattern.frequency * 0.8, 
            this.audioContext.currentTime + pattern.duration
        );
        
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + pattern.duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + pattern.duration);
    }
    
    createBackgroundMusic() {
        if (!this.audioContext || !this.musicEnabled) return;
        
        // Create a cheerful melody using multiple oscillators
        const melody = [
            { freq: 523, duration: 0.5 }, // C5
            { freq: 587, duration: 0.5 }, // D5
            { freq: 659, duration: 0.5 }, // E5
            { freq: 698, duration: 0.5 }, // F5
            { freq: 784, duration: 0.5 }, // G5
            { freq: 698, duration: 0.5 }, // F5
            { freq: 659, duration: 0.5 }, // E5
            { freq: 587, duration: 0.5 }, // D5
            { freq: 523, duration: 0.5 }, // C5
            { freq: 587, duration: 0.5 }, // D5
            { freq: 659, duration: 0.5 }, // E5
            { freq: 698, duration: 0.5 }, // F5
            { freq: 784, duration: 1.0 }, // G5
            { freq: 523, duration: 1.0 }  // C5
        ];
        
        this.playMelody(melody, 0);
    }
    
    playMelody(melody, index) {
        if (!this.musicEnabled || !this.audioContext) return;
        
        if (index >= melody.length) {
            // Loop the melody
            setTimeout(() => {
                this.playMelody(melody, 0);
            }, 1000);
            return;
        }
        
        const note = melody[index];
        
        // Create melody oscillator
        const melodyOsc = this.audioContext.createOscillator();
        const melodyGain = this.audioContext.createGain();
        
        melodyOsc.connect(melodyGain);
        melodyGain.connect(this.audioContext.destination);
        
        melodyOsc.type = 'sine';
        melodyOsc.frequency.setValueAtTime(note.freq, this.audioContext.currentTime);
        
        melodyGain.gain.setValueAtTime(0.05, this.audioContext.currentTime);
        melodyGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + note.duration);
        
        melodyOsc.start(this.audioContext.currentTime);
        melodyOsc.stop(this.audioContext.currentTime + note.duration);
        
        // Add harmony (lower octave)
        const harmonyOsc = this.audioContext.createOscillator();
        const harmonyGain = this.audioContext.createGain();
        
        harmonyOsc.connect(harmonyGain);
        harmonyGain.connect(this.audioContext.destination);
        
        harmonyOsc.type = 'triangle';
        harmonyOsc.frequency.setValueAtTime(note.freq / 2, this.audioContext.currentTime);
        
        harmonyGain.gain.setValueAtTime(0.03, this.audioContext.currentTime);
        harmonyGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + note.duration);
        
        harmonyOsc.start(this.audioContext.currentTime);
        harmonyOsc.stop(this.audioContext.currentTime + note.duration);
        
        // Play next note
        setTimeout(() => {
            this.playMelody(melody, index + 1);
        }, note.duration * 1000);
    }
    
    startBackgroundMusic() {
        if (!this.musicEnabled) return;
        
        // Ensure audio context is initialized
        if (!this.ensureAudioContext()) return;
        
        // Start background music after a short delay
        setTimeout(() => {
            this.createBackgroundMusic();
        }, 500);
    }
    
    stopBackgroundMusic() {
        this.musicEnabled = false;
    }
    
    initializeElements() {
        this.startScreen = document.getElementById('start-screen');
        this.playScreen = document.getElementById('play-screen');
        this.gameOverScreen = document.getElementById('game-over-screen');
        this.pauseScreen = document.getElementById('pause-screen');
        this.gameArea = document.getElementById('game-area');
        this.startBtn = document.getElementById('start-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.resumeBtn = document.getElementById('resume-btn');
        
        this.scoreElement = document.getElementById('score');
        this.linesElement = document.getElementById('lines');
        this.levelElement = document.getElementById('level');
        this.nextBlockElement = document.getElementById('next-block');
        this.nextBlockPreview = document.getElementById('next-block-preview');
        
        this.finalScoreElement = document.getElementById('final-score');
        this.finalLinesElement = document.getElementById('final-lines');
        this.finalLevelElement = document.getElementById('final-level');
        this.finalBlocksElement = document.getElementById('final-blocks');
        this.soundToggleBtn = document.getElementById('sound-toggle');
        this.musicToggleBtn = document.getElementById('music-toggle');
    }
    
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startGame());
        this.restartBtn.addEventListener('click', () => this.restartGame());
        this.resumeBtn.addEventListener('click', () => this.resumeGame());
        this.soundToggleBtn.addEventListener('click', () => this.toggleSound());
        this.musicToggleBtn.addEventListener('click', () => this.toggleMusic());
        
        // Keyboard controls
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // Mouse controls for block placement
        this.gameArea.addEventListener('click', (e) => this.handleMouseClick(e));
        
        // Initialize audio context on any user interaction
        document.addEventListener('click', () => {
            if (!this.audioContextInitialized) {
                this.ensureAudioContext();
            }
        });
    }
    
    initializeGrid() {
        this.grid = [];
        this.gameArea.innerHTML = '';
        
        for (let row = 0; row < this.gridHeight; row++) {
            this.grid[row] = [];
            for (let col = 0; col < this.gridWidth; col++) {
                this.grid[row][col] = 0;
                
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = row;
                cell.dataset.col = col;
                this.gameArea.appendChild(cell);
            }
        }
    }
    
    createBackgroundEffects() {
        // Create floating particles
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createFloatingParticle();
            }, i * 1000);
        }
        
        // Create sparkles
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createSparkle();
            }, i * 500);
        }
        
        // Continue creating particles
        setInterval(() => {
            this.createFloatingParticle();
        }, 2000);
        
        setInterval(() => {
            this.createSparkle();
        }, 800);
    }
    
    createFloatingAnimals() {
        const animals = ['🐱', '🐶', '🐰', '🐸', '🐧', '🦊', '🐨', '🐼', '🦁', '🐯', '🐸', '🦋', '🐝', '🐞', '🦄'];
        
        // Create initial floating animals
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                this.createFloatingAnimal(animals);
            }, i * 3000);
        }
        
        // Continue creating floating animals
        setInterval(() => {
            this.createFloatingAnimal(animals);
        }, 5000);
    }
    
    createFloatingAnimal(animals) {
        const animal = document.createElement('div');
        animal.className = 'floating-animal';
        animal.textContent = animals[Math.floor(Math.random() * animals.length)];
        
        // Random starting position
        animal.style.left = Math.random() * window.innerWidth + 'px';
        animal.style.top = '100vh';
        
        // Random animation duration
        const duration = 15 + Math.random() * 10; // 15-25 seconds
        animal.style.animationDuration = duration + 's';
        
        // Random delay
        animal.style.animationDelay = Math.random() * 2 + 's';
        
        document.body.appendChild(animal);
        
        // Remove element after animation
        setTimeout(() => {
            if (animal.parentNode) {
                animal.parentNode.removeChild(animal);
            }
        }, (duration + 2) * 1000);
    }
    
    createFloatingParticle() {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 20000);
    }
    
    createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.className = 'background-sparkle';
        sparkle.style.left = Math.random() * window.innerWidth + 'px';
        sparkle.style.top = Math.random() * window.innerHeight + 'px';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.remove();
            }
        }, 5000);
    }
    
    startGame() {
        this.resetGame();
        this.showScreen('play-screen');
        this.gameRunning = true;
        this.isPaused = false;
        this.spawnNewBlock();
        this.startGameLoop();
        
        // Start background music if enabled
        if (this.musicEnabled) {
            this.startBackgroundMusic();
        }
    }
    
    restartGame() {
        this.startGame();
    }
    
    resumeGame() {
        this.isPaused = false;
        this.showScreen('play-screen');
    }
    
    resetGame() {
        this.score = 0;
        this.lines = 0;
        this.level = 1;
        this.blocksPlaced = 0;
        this.dropSpeed = 1000;
        this.updateUI();
        this.initializeGrid();
        this.currentBlock = null;
        this.nextBlock = null;
    }
    
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
    
    spawnNewBlock() {
        if (this.nextBlock) {
            this.currentBlock = this.nextBlock;
        } else {
            this.currentBlock = this.createRandomBlock();
        }
        
        this.nextBlock = this.createRandomBlock();
        this.updateNextBlockPreview();
        
        // Position current block at top center
        this.currentBlock.x = Math.floor(this.gridWidth / 2) - Math.floor(this.currentBlock.shape[0].length / 2);
        this.currentBlock.y = 0;
        
        // Play sound when new animal appears (with delay to ensure audio context is ready)
        setTimeout(() => {
            this.playAnimalSound(this.currentBlock.name);
        }, 50);
        
        // Check if game over
        if (this.checkCollision(this.currentBlock.x, this.currentBlock.y, this.currentBlock.shape)) {
            this.endGame();
            return;
        }
        
        this.updateDisplay();
    }
    
    createRandomBlock() {
        const blockType = this.blockTypes[Math.floor(Math.random() * this.blockTypes.length)];
        return {
            shape: blockType.shape.map(row => [...row]),
            color: blockType.color,
            x: 0,
            y: 0
        };
    }
    
    updateNextBlockPreview() {
        this.nextBlockPreview.innerHTML = '';
        
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 4; col++) {
                const cell = document.createElement('div');
                cell.className = 'preview-cell';
                
                if (this.nextBlock && 
                    row < this.nextBlock.shape.length && 
                    col < this.nextBlock.shape[row].length && 
                    this.nextBlock.shape[row][col]) {
                    cell.classList.add('filled', this.nextBlock.color);
                    cell.innerHTML = this.getAnimalEmoji(this.nextBlock.name);
                }
                
                this.nextBlockPreview.appendChild(cell);
            }
        }
    }
    
    startGameLoop() {
        const gameLoop = (timestamp) => {
            if (!this.gameRunning || this.isPaused) {
                this.gameLoop = requestAnimationFrame(gameLoop);
                return;
            }
            
            if (timestamp - this.lastDropTime > this.dropSpeed) {
                this.dropBlock();
                this.lastDropTime = timestamp;
            }
            
            this.gameLoop = requestAnimationFrame(gameLoop);
        };
        
        this.gameLoop = requestAnimationFrame(gameLoop);
    }
    
    dropBlock() {
        if (!this.currentBlock) return;
        
        if (this.checkCollision(this.currentBlock.x, this.currentBlock.y + 1, this.currentBlock.shape)) {
            this.placeBlock();
            this.clearLines();
            this.spawnNewBlock();
        } else {
            this.currentBlock.y++;
            this.updateDisplay();
        }
    }
    
    placeBlock() {
        // Check for special power-up blocks
        if (this.currentBlock.special) {
            this.activatePowerUp(this.currentBlock.special);
            // Play special animal sound with delay
            setTimeout(() => {
                this.playAnimalSound(this.currentBlock.name);
            }, 50);
            this.currentBlock = null;
            return;
        }
        
        // Play sound when animal is placed (with delay to ensure audio context is ready)
        setTimeout(() => {
            this.playAnimalSound(this.currentBlock.name);
        }, 50);
        
        for (let row = 0; row < this.currentBlock.shape.length; row++) {
            for (let col = 0; col < this.currentBlock.shape[row].length; col++) {
                if (this.currentBlock.shape[row][col]) {
                    const gridRow = this.currentBlock.y + row;
                    const gridCol = this.currentBlock.x + col;
                    
                    if (gridRow >= 0 && gridRow < this.gridHeight && 
                        gridCol >= 0 && gridCol < this.gridWidth) {
                        this.grid[gridRow][gridCol] = this.currentBlock.color;
                    }
                }
            }
        }
        
        this.blocksPlaced++;
        this.currentBlock = null;
    }
    
    clearLines() {
        let linesCleared = 0;
        
        for (let row = this.gridHeight - 1; row >= 0; row--) {
            if (this.grid[row].every(cell => cell !== 0)) {
                this.grid.splice(row, 1);
                this.grid.unshift(new Array(this.gridWidth).fill(0));
                linesCleared++;
                row++; // Check the same row again
            }
        }
        
        if (linesCleared > 0) {
            this.lines += linesCleared;
            this.combo++;
            this.maxCombo = Math.max(this.maxCombo, this.combo);
            
            // Calculate score with combo multiplier
            const baseScore = linesCleared * 100 * this.level;
            const comboBonus = Math.min(this.combo * 50, 500); // Max 500 combo bonus
            const totalScore = (baseScore + comboBonus) * this.scoreMultiplier;
            
            this.score += Math.floor(totalScore);
            this.showScoreEffect(`+${Math.floor(totalScore)}`);
            
            if (this.combo > 1) {
                this.showComboEffect(`COMBO x${this.combo}!`);
            }
            
            // Create particle effects
            this.createParticleEffect(linesCleared);
            
            // Level up every 10 lines
            const newLevel = Math.floor(this.lines / 10) + 1;
            if (newLevel > this.level) {
                this.level = newLevel;
                this.dropSpeed = Math.max(100, 1000 - (this.level - 1) * 100);
                this.showLevelUpEffect();
            }
            
            this.updateUI();
            this.updateDisplay();
        } else {
            // Reset combo if no lines cleared
            this.combo = 0;
        }
    }
    
    checkCollision(x, y, shape) {
        for (let row = 0; row < shape.length; row++) {
            for (let col = 0; col < shape[row].length; col++) {
                if (shape[row][col]) {
                    const gridRow = y + row;
                    const gridCol = x + col;
                    
                    // Check boundaries
                    if (gridRow >= this.gridHeight || gridCol < 0 || gridCol >= this.gridWidth) {
                        return true;
                    }
                    
                    // Check collision with placed blocks
                    if (gridRow >= 0 && this.grid[gridRow][gridCol] !== 0) {
                        return true;
                    }
                }
            }
        }
        return false;
    }
    
    rotateBlock() {
        if (!this.currentBlock) return;
        
        const rotated = this.currentBlock.shape[0].map((_, colIndex) =>
            this.currentBlock.shape.map(row => row[colIndex]).reverse()
        );
        
        if (!this.checkCollision(this.currentBlock.x, this.currentBlock.y, rotated)) {
            this.currentBlock.shape = rotated;
            this.updateDisplay();
        }
    }
    
    moveBlock(direction) {
        if (!this.currentBlock) return;
        
        const newX = this.currentBlock.x + direction;
        
        if (!this.checkCollision(newX, this.currentBlock.y, this.currentBlock.shape)) {
            this.currentBlock.x = newX;
            this.updateDisplay();
        }
    }
    
    handleKeyPress(e) {
        if (!this.gameRunning || this.isPaused) {
            if (e.code === 'KeyP') {
                this.togglePause();
            }
            return;
        }
        
        switch (e.code) {
            case 'ArrowLeft':
                e.preventDefault();
                this.moveBlock(-1);
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.moveBlock(1);
                break;
            case 'ArrowDown':
                e.preventDefault();
                this.dropBlock();
                break;
            case 'Space':
                e.preventDefault();
                this.rotateBlock();
                break;
            case 'KeyP':
                e.preventDefault();
                this.togglePause();
                break;
        }
    }
    
    handleMouseClick(e) {
        if (!this.gameRunning || this.isPaused || !this.currentBlock) return;
        
        const cell = e.target;
        if (!cell.classList.contains('cell')) return;
        
        const col = parseInt(cell.dataset.col);
        const newX = col - Math.floor(this.currentBlock.shape[0].length / 2);
        
        if (!this.checkCollision(newX, this.currentBlock.y, this.currentBlock.shape)) {
            this.currentBlock.x = newX;
            this.updateDisplay();
        }
    }
    
    togglePause() {
        if (!this.gameRunning) return;
        
        this.isPaused = !this.isPaused;
        if (this.isPaused) {
            this.showScreen('pause-screen');
        } else {
            this.showScreen('play-screen');
        }
    }
    
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        this.soundToggleBtn.textContent = this.soundEnabled ? '🔊' : '🔇';
        
        // Play a test sound when enabling
        if (this.soundEnabled) {
            // Ensure audio context is initialized on first user interaction
            this.ensureAudioContext();
            setTimeout(() => {
                this.playAnimalSound('CAT');
            }, 100);
        }
    }
    
    toggleMusic() {
        this.musicEnabled = !this.musicEnabled;
        this.musicToggleBtn.textContent = this.musicEnabled ? '🎵' : '🔇';
        
        if (this.musicEnabled) {
            // Ensure audio context is initialized
            this.ensureAudioContext();
            this.startBackgroundMusic();
        } else {
            this.stopBackgroundMusic();
        }
    }
    
    updateDisplay() {
        // Clear current block display
        document.querySelectorAll('.cell').forEach(cell => {
            cell.classList.remove('current');
            cell.innerHTML = ''; // Clear any emoji content
        });
        
        // Show current block
        if (this.currentBlock) {
            for (let row = 0; row < this.currentBlock.shape.length; row++) {
                for (let col = 0; col < this.currentBlock.shape[row].length; col++) {
                    if (this.currentBlock.shape[row][col]) {
                        const gridRow = this.currentBlock.y + row;
                        const gridCol = this.currentBlock.x + col;
                        
                        if (gridRow >= 0 && gridRow < this.gridHeight && 
                            gridCol >= 0 && gridCol < this.gridWidth) {
                            const cell = document.querySelector(`[data-row="${gridRow}"][data-col="${gridCol}"]`);
                            if (cell) {
                                cell.classList.add('current');
                                cell.innerHTML = this.getAnimalEmoji(this.currentBlock.name);
                            }
                        }
                    }
                }
            }
        }
        
        // Show placed blocks
        document.querySelectorAll('.cell').forEach(cell => {
            cell.classList.remove('filled', 'red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'cyan', 'lime', 'magenta', 'teal', 'coral', 'gold', 'silver', 'emerald', 'violet', 'turquoise', 'salmon', 'lavender', 'mint', 'brown', 'gray', 'black', 'fire', 'rainbow', 'silver');
            
            const row = parseInt(cell.dataset.row);
            const col = parseInt(cell.dataset.col);
            
            if (this.grid[row][col] !== 0) {
                cell.classList.add('filled', this.grid[row][col]);
                // Add animal emoji for placed blocks
                const animalName = this.getAnimalNameFromColor(this.grid[row][col]);
                if (animalName) {
                    cell.innerHTML = this.getAnimalEmoji(animalName);
                }
            }
        });
    }
    
    getAnimalEmoji(animalName) {
        const animalEmojis = {
            'CAT': '🐱',
            'DOG': '🐶',
            'BIRD': '🐦',
            'FISH': '🐠',
            'BUNNY': '🐰',
            'ELEPHANT': '🐘',
            'LION': '🦁',
            'TIGER': '🐅',
            'PANDA': '🐼',
            'MONKEY': '🐒',
            'PENGUIN': '🐧',
            'OWL': '🦉',
            'FROG': '🐸',
            'BUTTERFLY': '🦋',
            'SNAIL': '🐌',
            'TURTLE': '🐢',
            'DOLPHIN': '🐬',
            'KOALA': '🐨',
            'GIRAFFE': '🦒',
            'ZEBRA': '🦓',
            'UNICORN': '🦄',
            'DRAGON': '🐉',
            'PHOENIX': '🔥',
            'MAGNETIC_FOX': '🦊'
        };
        return animalEmojis[animalName] || '🐾';
    }
    
    getAnimalNameFromColor(color) {
        // Map colors back to animal names for placed blocks
        const colorToAnimal = {
            'orange': 'CAT',
            'brown': 'DOG',
            'yellow': 'BIRD',
            'blue': 'FISH',
            'pink': 'BUNNY',
            'gray': 'ELEPHANT',
            'gold': 'LION',
            'black': 'PANDA',
            'purple': 'OWL',
            'green': 'FROG',
            'magenta': 'BUTTERFLY',
            'rainbow': 'UNICORN',
            'fire': 'DRAGON',
            'silver': 'MAGNETIC_FOX'
        };
        return colorToAnimal[color];
    }
    
    showScoreEffect(text) {
        const effect = document.createElement('div');
        effect.className = 'score-effect';
        effect.textContent = text;
        effect.style.left = '50%';
        effect.style.top = '30%';
        
        this.gameArea.appendChild(effect);
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.remove();
            }
        }, 1000);
    }
    
    showLevelUpEffect() {
        const effect = document.createElement('div');
        effect.className = 'level-up-effect';
        effect.textContent = `Level ${this.level}!`;
        
        this.gameArea.appendChild(effect);
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.remove();
            }
        }, 2000);
    }
    
    activatePowerUp(type) {
        switch (type) {
            case 'bomb':
                this.bombEffect();
                break;
            case 'rainbow':
                this.rainbowEffect();
                break;
            case 'laser':
                this.laserEffect();
                break;
            case 'magnet':
                this.magnetEffect();
                break;
        }
        this.blocksPlaced++;
    }
    
    bombEffect() {
        // Clear a 3x3 area around the bomb
        const centerRow = Math.floor(this.gridHeight / 2);
        const centerCol = Math.floor(this.gridWidth / 2);
        
        for (let row = centerRow - 1; row <= centerRow + 1; row++) {
            for (let col = centerCol - 1; col <= centerCol + 1; col++) {
                if (row >= 0 && row < this.gridHeight && col >= 0 && col < this.gridWidth) {
                    if (this.grid[row][col] !== 0) {
                        this.grid[row][col] = 0;
                        this.score += 50;
                    }
                }
            }
        }
        
        this.createExplosionEffect(centerRow, centerCol);
        this.showScoreEffect('BOOM! +150');
        this.updateDisplay();
    }
    
    rainbowEffect() {
        // Clear all blocks of the same color as the most common color
        const colorCount = {};
        for (let row = 0; row < this.gridHeight; row++) {
            for (let col = 0; col < this.gridWidth; col++) {
                if (this.grid[row][col] !== 0) {
                    colorCount[this.grid[row][col]] = (colorCount[this.grid[row][col]] || 0) + 1;
                }
            }
        }
        
        const mostCommonColor = Object.keys(colorCount).reduce((a, b) => 
            colorCount[a] > colorCount[b] ? a : b, 'red');
        
        let cleared = 0;
        for (let row = 0; row < this.gridHeight; row++) {
            for (let col = 0; col < this.gridWidth; col++) {
                if (this.grid[row][col] === mostCommonColor) {
                    this.grid[row][col] = 0;
                    cleared++;
                }
            }
        }
        
        this.score += cleared * 25;
        this.showScoreEffect(`RAINBOW! +${cleared * 25}`);
        this.updateDisplay();
    }
    
    laserEffect() {
        // Clear the bottom row
        let cleared = 0;
        for (let col = 0; col < this.gridWidth; col++) {
            if (this.grid[this.gridHeight - 1][col] !== 0) {
                this.grid[this.gridHeight - 1][col] = 0;
                cleared++;
            }
        }
        
        this.score += cleared * 30;
        this.showScoreEffect(`LASER! +${cleared * 30}`);
        this.updateDisplay();
    }
    
    magnetEffect() {
        // Pull all blocks down by one row
        for (let row = this.gridHeight - 2; row >= 0; row--) {
            for (let col = 0; col < this.gridWidth; col++) {
                if (this.grid[row][col] !== 0 && this.grid[row + 1][col] === 0) {
                    this.grid[row + 1][col] = this.grid[row][col];
                    this.grid[row][col] = 0;
                }
            }
        }
        
        this.score += 100;
        this.showScoreEffect('MAGNET! +100');
        this.updateDisplay();
    }
    
    createExplosionEffect(row, col) {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = (col * 20 + Math.random() * 20) + 'px';
            particle.style.top = (row * 20 + Math.random() * 20) + 'px';
            particle.style.background = `hsl(${Math.random() * 60}, 100%, 50%)`;
            
            this.gameArea.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.remove();
                }
            }, 1000);
        }
    }
    
    createParticleEffect(count) {
        for (let i = 0; i < count * 5; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * this.gameArea.offsetWidth + 'px';
            particle.style.top = Math.random() * this.gameArea.offsetHeight + 'px';
            particle.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
            
            this.gameArea.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.remove();
                }
            }, 1000);
        }
    }
    
    showComboEffect(text) {
        const effect = document.createElement('div');
        effect.className = 'combo-effect';
        effect.textContent = text;
        effect.style.left = '50%';
        effect.style.top = '40%';
        
        this.gameArea.appendChild(effect);
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.remove();
            }
        }, 1500);
    }
    
    updateUI() {
        this.scoreElement.textContent = this.score;
        this.linesElement.textContent = this.lines;
        this.levelElement.textContent = this.level;
    }
    
    endGame() {
        this.gameRunning = false;
        if (this.gameLoop) {
            cancelAnimationFrame(this.gameLoop);
        }
        
        // Update final stats
        this.finalScoreElement.textContent = this.score;
        this.finalLinesElement.textContent = this.lines;
        this.finalLevelElement.textContent = this.level;
        this.finalBlocksElement.textContent = this.blocksPlaced;
        
        this.showScreen('game-over-screen');
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new BuildingBlocksGame();
});
