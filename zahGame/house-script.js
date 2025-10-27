class HouseBuildingGame {
    constructor() {
        this.budget = 5000;
        this.totalCost = 0;
        this.currentTool = 'wall';
        this.selectedElement = null;
        this.houseElements = [];
        this.soundEnabled = true;
        this.audioContext = null;
        
        // Room detection
        this.rooms = {
            bedroom: 0,
            kitchen: 0,
            bathroom: 0,
            livingroom: 0
        };
        
        // Item costs
        this.itemCosts = {
            wall: 50,
            door: 100,
            window: 75,
            // Bedroom Furniture
            bed: 200,
            nightstand: 120,
            dresser: 180,
            wardrobe: 250,
            // Living Room Furniture
            sofa: 300,
            coffee-table: 150,
            armchair: 200,
            bookshelf: 120,
            // Kitchen Furniture
            kitchen-table: 180,
            kitchen-chair: 80,
            cabinet: 150,
            island: 400,
            // Bathroom Furniture
            toilet: 200,
            bathtub: 300,
            sink: 150,
            shower: 250,
            // Appliances
            fridge: 400,
            stove: 250,
            tv: 500,
            // Decoration
            plant: 30,
            lamp: 60,
            picture: 40
        };
        
        // Room type detection based on items
        this.roomTypes = {
            bedroom: ['bed', 'nightstand', 'dresser', 'wardrobe', 'lamp'],
            kitchen: ['fridge', 'stove', 'kitchen-table', 'kitchen-chair', 'cabinet', 'island'],
            bathroom: ['toilet', 'bathtub', 'sink', 'shower'],
            livingroom: ['sofa', 'coffee-table', 'armchair', 'bookshelf', 'tv', 'lamp']
        };
        
        this.init();
    }
    
    init() {
        console.log('Initializing House Building Game...');
        try {
            this.bindEvents();
            this.updateDisplay();
            this.initializeAudioContext();
            console.log('Game initialized successfully');
        } catch (error) {
            console.error('Error initializing game:', error);
        }
    }
    
    bindEvents() {
        try {
            // Tool selection
            const toolButtons = document.querySelectorAll('.tool-btn');
            console.log('Found', toolButtons.length, 'tool buttons');
            
            toolButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.selectTool(e.currentTarget.dataset.tool);
                });
            });
            
            // Canvas interaction
            const canvas = document.getElementById('house-canvas');
            if (!canvas) {
                console.error('Canvas element not found');
                return;
            }
            
            canvas.addEventListener('click', (e) => {
                this.handleCanvasClick(e);
            });
            
            // Action buttons
            const saveBtn = document.getElementById('save-house');
            const loadBtn = document.getElementById('load-house');
            const exportBtn = document.getElementById('export-house');
            const soundBtn = document.getElementById('sound-toggle');
            
            if (saveBtn) saveBtn.addEventListener('click', () => this.saveHouse());
            if (loadBtn) loadBtn.addEventListener('click', () => this.loadHouse());
            if (exportBtn) exportBtn.addEventListener('click', () => this.exportHouse());
            if (soundBtn) soundBtn.addEventListener('click', () => this.toggleSound());
            
            // Initialize audio context on first user interaction
            document.addEventListener('click', () => {
                this.initializeAudioContext();
            }, { once: true });
            
            console.log('Events bound successfully');
        } catch (error) {
            console.error('Error binding events:', error);
        }
    }
    
    initializeAudioContext() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }
    
    selectTool(tool) {
        this.currentTool = tool;
        
        // Update active tool button
        document.querySelectorAll('.tool-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.querySelector(`[data-tool="${tool}"]`).classList.add('active');
        
        // Clear selection if switching tools
        if (this.selectedElement) {
            this.selectedElement.classList.remove('selected');
            this.selectedElement = null;
        }
        
        this.playSound('toolSelect');
    }
    
    handleCanvasClick(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Snap to grid
        const gridSize = 40;
        const gridX = Math.floor(x / gridSize) * gridSize;
        const gridY = Math.floor(y / gridSize) * gridSize;
        
        if (this.currentTool === 'select') {
            this.selectElement(gridX, gridY);
        } else if (this.currentTool === 'delete') {
            this.deleteElement(gridX, gridY);
        } else if (this.currentTool === 'clear') {
            this.clearAll();
        } else {
            this.placeElement(this.currentTool, gridX, gridY);
        }
    }
    
    placeElement(type, x, y) {
        const cost = this.itemCosts[type];
        
        if (this.budget < cost) {
            this.showBudgetWarning();
            return;
        }
        
        // Check if position is already occupied
        if (this.isPositionOccupied(x, y)) {
            this.playSound('error');
            return;
        }
        
        // Validate coordinates
        if (x < 0 || y < 0 || x > 800 || y > 600) {
            console.warn('Invalid coordinates:', x, y);
            return;
        }
        
        try {
            // Create element
            const element = document.createElement('div');
            element.className = `house-element ${type} placed`;
            element.style.left = x + 'px';
            element.style.top = y + 'px';
            element.style.width = '40px';
            element.style.height = '40px';
            element.dataset.type = type;
            element.dataset.x = x;
            element.dataset.y = y;
            
            // Add emoji based on type
            const emojis = {
                wall: '🧱',
                door: '🚪',
                window: '🪟',
                // Bedroom Furniture
                bed: '🛏️',
                nightstand: '🛏️',
                dresser: '🗄️',
                wardrobe: '👔',
                // Living Room Furniture
                sofa: '🛋️',
                'coffee-table': '🪑',
                armchair: '🪑',
                bookshelf: '📚',
                // Kitchen Furniture
                'kitchen-table': '🪑',
                'kitchen-chair': '🪑',
                cabinet: '🗄️',
                island: '🏝️',
                // Bathroom Furniture
                toilet: '🚽',
                bathtub: '🛁',
                sink: '🚰',
                shower: '🚿',
                // Appliances
                fridge: '🧊',
                stove: '🔥',
                tv: '📺',
                // Decoration
                plant: '🪴',
                lamp: '💡',
                picture: '🖼️'
            };
            
            element.textContent = emojis[type] || '❓';
            
            // Add to canvas
            const canvas = document.getElementById('house-canvas');
            if (!canvas) {
                console.error('Canvas not found');
                return;
            }
            canvas.appendChild(element);
            
            // Store element data
            this.houseElements.push({
                type: type,
                x: x,
                y: y,
                element: element
            });
            
            // Update budget and stats
            this.budget -= cost;
            this.totalCost += cost;
            this.updateDisplay();
            this.updateRooms();
            this.checkAchievements();
            
            this.playSound('placeItem');
        } catch (error) {
            console.error('Error placing element:', error);
        }
    }
    
    selectElement(x, y) {
        // Clear previous selection
        if (this.selectedElement) {
            this.selectedElement.classList.remove('selected');
        }
        
        // Find element at position
        const element = this.houseElements.find(item => 
            item.x === x && item.y === y
        );
        
        if (element) {
            this.selectedElement = element.element;
            this.selectedElement.classList.add('selected');
            this.playSound('select');
        }
    }
    
    deleteElement(x, y) {
        const elementIndex = this.houseElements.findIndex(item => 
            item.x === x && item.y === y
        );
        
        if (elementIndex !== -1) {
            const element = this.houseElements[elementIndex];
            const cost = this.itemCosts[element.type];
            
            // Remove from DOM
            element.element.remove();
            
            // Remove from array
            this.houseElements.splice(elementIndex, 1);
            
            // Refund budget
            this.budget += cost;
            this.totalCost -= cost;
            
            this.updateDisplay();
            this.updateRooms();
            this.playSound('delete');
        }
    }
    
    clearAll() {
        if (confirm('Are you sure you want to clear the entire house?')) {
            this.houseElements.forEach(item => {
                item.element.remove();
            });
            
            this.houseElements = [];
            this.budget = 5000;
            this.totalCost = 0;
            this.rooms = { bedroom: 0, kitchen: 0, bathroom: 0, livingroom: 0 };
            
            this.updateDisplay();
            this.updateRooms();
            this.playSound('clear');
        }
    }
    
    isPositionOccupied(x, y) {
        return this.houseElements.some(item => item.x === x && item.y === y);
    }
    
    updateRooms() {
        // Reset room counts
        this.rooms = { bedroom: 0, kitchen: 0, bathroom: 0, livingroom: 0 };
        
        // Group elements by proximity to detect rooms
        const rooms = this.detectRooms();
        
        // Count room types
        rooms.forEach(room => {
            const roomType = this.detectRoomType(room);
            if (roomType && this.rooms[roomType] !== undefined) {
                this.rooms[roomType]++;
            }
        });
        
        this.updateRoomDisplay();
    }
    
    detectRooms() {
        // Simple room detection based on enclosed spaces
        const rooms = [];
        const visited = new Set();
        
        this.houseElements.forEach(item => {
            if (visited.has(`${item.x},${item.y}`)) return;
            
            const room = this.floodFill(item.x, item.y, visited);
            if (room.length > 3) { // Minimum room size
                rooms.push(room);
            }
        });
        
        return rooms;
    }
    
    floodFill(startX, startY, visited) {
        const room = [];
        const stack = [{x: startX, y: startY}];
        const gridSize = 40;
        
        while (stack.length > 0) {
            const {x, y} = stack.pop();
            const key = `${x},${y}`;
            
            if (visited.has(key)) continue;
            visited.add(key);
            
            const element = this.houseElements.find(item => item.x === x && item.y === y);
            if (element) {
                room.push(element);
                
                // Check adjacent positions
                const directions = [
                    {dx: gridSize, dy: 0},
                    {dx: -gridSize, dy: 0},
                    {dx: 0, dy: gridSize},
                    {dx: 0, dy: -gridSize}
                ];
                
                directions.forEach(dir => {
                    const newX = x + dir.dx;
                    const newY = y + dir.dy;
                    const newKey = `${newX},${newY}`;
                    
                    if (!visited.has(newKey)) {
                        const adjacentElement = this.houseElements.find(item => 
                            item.x === newX && item.y === newY
                        );
                        if (adjacentElement) {
                            stack.push({x: newX, y: newY});
                        }
                    }
                });
            }
        }
        
        return room;
    }
    
    detectRoomType(room) {
        const itemTypes = room.map(item => item.type);
        
        // Count how many items match each room type
        const roomScores = {};
        
        for (const [roomType, requiredItems] of Object.entries(this.roomTypes)) {
            let score = 0;
            requiredItems.forEach(item => {
                if (itemTypes.includes(item)) {
                    score++;
                }
            });
            roomScores[roomType] = score;
        }
        
        // Find the room type with the highest score
        let bestRoomType = null;
        let bestScore = 0;
        
        for (const [roomType, score] of Object.entries(roomScores)) {
            if (score > bestScore && score >= 2) { // Minimum 2 items to be considered a room
                bestScore = score;
                bestRoomType = roomType;
            }
        }
        
        return bestRoomType;
    }
    
    updateRoomDisplay() {
        document.getElementById('total-rooms').textContent = 
            Object.values(this.rooms).reduce((sum, count) => sum + count, 0);
        
        document.getElementById('bedroom-count').textContent = this.rooms.bedroom;
        document.getElementById('kitchen-count').textContent = this.rooms.kitchen;
        document.getElementById('bathroom-count').textContent = this.rooms.bathroom;
        document.getElementById('livingroom-count').textContent = this.rooms.livingroom;
    }
    
    checkAchievements() {
        const totalRooms = Object.values(this.rooms).reduce((sum, count) => sum + count, 0);
        const totalItems = this.houseElements.length;
        
        // First Room achievement
        if (totalRooms >= 1) {
            this.unlockAchievement('first-room');
        }
        
        // Furnished House achievement
        if (totalItems >= 10) {
            this.unlockAchievement('furnished-house');
        }
        
        // Budget Master achievement
        if (this.budget > 0 && this.totalCost > 0) {
            this.unlockAchievement('budget-master');
        }
    }
    
    unlockAchievement(achievementId) {
        const achievement = document.getElementById(achievementId);
        if (achievement && !achievement.classList.contains('unlocked')) {
            achievement.classList.add('unlocked');
            achievement.querySelector('.status').textContent = '✅';
            this.playSound('achievement');
        }
    }
    
    updateDisplay() {
        document.getElementById('budget').textContent = `💰 ${this.budget}`;
        document.getElementById('rooms').textContent = Object.values(this.rooms).reduce((sum, count) => sum + count, 0);
        document.getElementById('items').textContent = this.houseElements.length;
        document.getElementById('total-cost').textContent = `$${this.totalCost}`;
        document.getElementById('remaining-budget').textContent = `$${this.budget}`;
        
        // Budget warning
        if (this.budget < 100) {
            document.getElementById('budget').classList.add('budget-warning');
        } else {
            document.getElementById('budget').classList.remove('budget-warning');
        }
    }
    
    showBudgetWarning() {
        const budgetEl = document.getElementById('budget');
        budgetEl.classList.add('budget-warning');
        
        setTimeout(() => {
            budgetEl.classList.remove('budget-warning');
        }, 2000);
        
        this.playSound('error');
    }
    
    saveHouse() {
        const houseData = {
            elements: this.houseElements.map(item => ({
                type: item.type,
                x: item.x,
                y: item.y
            })),
            budget: this.budget,
            totalCost: this.totalCost,
            timestamp: new Date().toISOString()
        };
        
        localStorage.setItem('savedHouse', JSON.stringify(houseData));
        this.playSound('save');
        alert('House saved successfully!');
    }
    
    loadHouse() {
        const savedData = localStorage.getItem('savedHouse');
        if (!savedData) {
            alert('No saved house found!');
            return;
        }
        
        if (confirm('This will replace your current house. Continue?')) {
            const houseData = JSON.parse(savedData);
            
            // Clear current house
            this.clearAll();
            
            // Restore budget
            this.budget = houseData.budget;
            this.totalCost = houseData.totalCost;
            
            // Restore elements
            houseData.elements.forEach(itemData => {
                this.placeElement(itemData.type, itemData.x, itemData.y);
            });
            
            this.playSound('load');
            alert('House loaded successfully!');
        }
    }
    
    exportHouse() {
        const houseData = {
            elements: this.houseElements.map(item => ({
                type: item.type,
                x: item.x,
                y: item.y
            })),
            budget: this.budget,
            totalCost: this.totalCost,
            rooms: this.rooms,
            timestamp: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(houseData, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = 'my-house.json';
        link.click();
        
        this.playSound('export');
    }
    
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const soundBtn = document.getElementById('sound-toggle');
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
            case 'toolSelect':
                frequency = 523.25; // C5
                duration = 0.1;
                break;
            case 'placeItem':
                frequency = 659.25; // E5
                duration = 0.2;
                break;
            case 'select':
                frequency = 392; // G4
                duration = 0.1;
                break;
            case 'delete':
                frequency = 330; // E4
                duration = 0.15;
                break;
            case 'clear':
                frequency = 220; // A3
                duration = 0.3;
                break;
            case 'save':
                frequency = 523.25; // C5
                duration = 0.2;
                break;
            case 'load':
                frequency = 659.25; // E5
                duration = 0.2;
                break;
            case 'export':
                frequency = 783.99; // G5
                duration = 0.2;
                break;
            case 'achievement':
                frequency = 1046.5; // C6
                duration = 0.5;
                break;
            case 'error':
                frequency = 220; // A3
                duration = 0.3;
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
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.houseGame = new HouseBuildingGame();
});
