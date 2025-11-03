// Business Booking & Accounting System - Main JavaScript
class BookingSystem {
    constructor() {
        this.activeTimers = new Map();
        this.notifications = [];
        this.barcodeScannerActive = false;
        this.currentBooking = null;
        
        this.initializeEventListeners();
        this.loadSystemData();
    }

    initializeEventListeners() {
        // Barcode scanner integration
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && this.barcodeScannerActive) {
                this.processBarcode();
            }
        });

        // Auto-save functionality
        setInterval(() => {
            this.saveSystemState();
        }, 30000); // Save every 30 seconds
    }

    loadSystemData() {
        // Load data from systemData instance
        this.rooms = window.systemData.rooms;
        this.bookings = window.systemData.bookings;
        this.products = window.systemData.products;
        this.transactions = window.systemData.transactions;
    }

    // Dashboard Initialization
    initializeDashboard() {
        this.updateStats();
        this.renderRoomGrid();
        this.startRealTimeUpdates();
        this.loadNotifications();
    }

    // Statistics Update
    updateStats() {
        const stats = window.systemData.getDailyStats();
        
        // Update revenue
        const revenueEl = document.getElementById('dailyRevenue');
        if (revenueEl) {
            revenueEl.textContent = `${stats.totalRevenue.toFixed(2)} JOD`;
        }

        // Update active bookings
        const activeBookings = this.bookings.filter(b => b.status === 'active').length;
        const activeEl = document.getElementById('activeBookings');
        if (activeEl) {
            activeEl.textContent = activeBookings;
        }

        // Update available rooms
        const availableRooms = this.rooms.filter(r => r.status === 'available').length;
        const availableEl = document.getElementById('availableRooms');
        if (availableEl) {
            availableEl.textContent = availableRooms;
        }

        // Update total products
        const totalProducts = this.products.length;
        const productsEl = document.getElementById('totalProducts');
        if (productsEl) {
            productsEl.textContent = totalProducts;
        }
    }

    // Room Grid Rendering
    renderRoomGrid() {
        const grid = document.getElementById('roomGrid');
        if (!grid) return;

        grid.innerHTML = '';

        this.rooms.forEach(room => {
            const roomCard = this.createRoomCard(room);
            grid.appendChild(roomCard);
        });
    }

    createRoomCard(room) {
        const card = document.createElement('div');
        const isAvailable = room.status === 'available';
        const statusClass = isAvailable ? 'available' : 'occupied';
        
        card.className = `room-card ${statusClass} rounded-xl p-4 text-white cursor-pointer`;
        card.onclick = () => this.handleRoomClick(room);

        let timerDisplay = '';
        let bookingInfo = '';

        if (!isAvailable && room.currentBooking) {
            const booking = this.bookings.find(b => b.id === room.currentBooking);
            if (booking) {
                const timeLeft = this.formatTimeRemaining(booking.timeRemaining);
                timerDisplay = `<div class="timer-display text-sm font-mono">${timeLeft}</div>`;
                bookingInfo = `<div class="text-xs opacity-75">${booking.customerName}</div>`;
            }
        }

        card.innerHTML = `
            <div class="text-center">
                <div class="text-lg font-bold mb-1">${room.name}</div>
                <div class="text-sm opacity-75 mb-2">${room.type.charAt(0).toUpperCase() + room.type.slice(1)}</div>
                ${timerDisplay}
                ${bookingInfo}
                <div class="text-xs opacity-60 mt-2">
                    ${isAvailable ? 'Available' : 'Occupied'}
                </div>
            </div>
        `;

        return card;
    }

    // Room Click Handler
    handleRoomClick(room) {
        if (room.status === 'available') {
            this.showBookingModal(room);
        } else {
            this.showRoomDetails(room);
        }
    }

    // Booking Modal
    showBookingModal(room) {
        const modal = document.getElementById('bookingModal');
        const content = document.getElementById('modalContent');
        
        if (!modal || !content) return;

        content.innerHTML = `
            <div class="space-y-4">
                <div class="text-center">
                    <h4 class="text-lg font-semibold">${room.name}</h4>
                    <p class="text-gray-300 text-sm">${room.type.charAt(0).toUpperCase() + room.type.slice(1)} Room</p>
                    <p class="text-blue-400 font-bold">Base Price: ${room.basePrice} JOD</p>
                </div>
                
                <div class="space-y-3">
                    <input type="text" id="customerName" placeholder="Customer Name" 
                           class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2">
                    <input type="tel" id="customerPhone" placeholder="Phone Number" 
                           class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2">
                    <select id="duration" class="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2">
                        <option value="1">1 Hour</option>
                        <option value="2">2 Hours</option>
                        <option value="3">3 Hours</option>
                        <option value="4">4 Hours</option>
                        <option value="5">5 Hours</option>
                        <option value="6" selected>6 Hours</option>
                    </select>
                </div>
                
                <div class="flex space-x-3">
                    <button onclick="bookingSystem.createBooking('${room.id}')" 
                            class="flex-1 bg-green-600 hover:bg-green-700 rounded-lg py-2 transition-colors">
                        Confirm Booking
                    </button>
                    <button onclick="bookingSystem.closeBookingModal()" 
                            class="flex-1 bg-gray-600 hover:bg-gray-700 rounded-lg py-2 transition-colors">
                        Cancel
                    </button>
                </div>
            </div>
        `;

        modal.classList.remove('hidden');
    }

    // Create Booking
    createBooking(roomId) {
        const customerName = document.getElementById('customerName').value;
        const customerPhone = document.getElementById('customerPhone').value;
        const duration = parseInt(document.getElementById('duration').value);

        if (!customerName || !customerPhone) {
            this.showNotification('Please fill in all required fields', 'error');
            return;
        }

        try {
            const booking = window.systemData.createBooking(roomId, {
                name: customerName,
                phone: customerPhone
            }, duration);

            // Record attendance
            window.systemData.recordAttendance(customerPhone, customerName);

            // Start timer
            this.startBookingTimer(booking);

            // Send WhatsApp notification
            this.sendWhatsAppNotification(booking, 'bookingConfirmation');

            // Update UI
            this.updateStats();
            this.renderRoomGrid();
            this.closeBookingModal();

            this.showNotification('Booking created successfully!', 'success');
            
        } catch (error) {
            this.showNotification(error.message, 'error');
        }
    }

    // Timer Management
    startBookingTimer(booking) {
        const timer = setInterval(() => {
            booking.timeRemaining -= 1000; // Decrement by 1 second

            if (booking.timeRemaining <= 0) {
                // Booking expired
                this.endBooking(booking.id);
                clearInterval(timer);
            } else if (booking.timeRemaining <= 30 * 60 * 1000 && 
                      !booking.notificationsSent.includes('30min_warning')) {
                // 30 minutes warning
                this.sendWhatsAppNotification(booking, 'timeWarning');
                booking.notificationsSent.push('30min_warning');
            } else if (booking.timeRemaining <= 10 * 60 * 1000 && 
                      !booking.notificationsSent.includes('10min_warning')) {
                // 10 minutes warning
                this.sendWhatsAppNotification(booking, 'timeWarning');
                booking.notificationsSent.push('10min_warning');
            }

            // Update UI
            this.renderRoomGrid();
        }, 1000);

        this.activeTimers.set(booking.id, timer);
    }

    // End Booking
    endBooking(bookingId) {
        const booking = this.bookings.find(b => b.id === bookingId);
        if (!booking) return;

        booking.status = 'completed';
        booking.endTime = new Date();

        // Clear timer
        const timer = this.activeTimers.get(bookingId);
        if (timer) {
            clearInterval(timer);
            this.activeTimers.delete(bookingId);
        }

        // Update room status
        const room = this.rooms.find(r => r.id === booking.roomId);
        if (room) {
            room.status = 'available';
            room.currentBooking = null;
        }

        // Send end notification
        this.sendWhatsAppNotification(booking, 'sessionEnd');

        // Update UI
        this.updateStats();
        this.renderRoomGrid();

        this.showNotification('Booking session ended', 'info');
    }

    // Barcode System
    handleBarcodeScan(event) {
        if (event.key === 'Enter') {
            const barcodeInput = document.getElementById('barcodeInput');
            const barcode = barcodeInput.value.trim();
            
            if (barcode) {
                this.processBarcode(barcode);
                barcodeInput.value = '';
            }
        }
    }

    processBarcode(barcode) {
        const product = window.systemData.findProductByBarcode(barcode);
        
        if (product) {
            this.displayScannedProduct(product);
            
            // Auto-add to current booking if exists
            if (this.currentBooking) {
                this.addProductToBooking(this.currentBooking, product);
            }
        } else {
            this.showNotification('Product not found', 'error');
        }
    }

    displayScannedProduct(product) {
        const productDiv = document.getElementById('scannedProduct');
        const nameEl = document.getElementById('productName');
        const priceEl = document.getElementById('productPrice');
        
        if (productDiv && nameEl && priceEl) {
            nameEl.textContent = product.name;
            priceEl.textContent = `${product.price} JOD`;
            productDiv.classList.remove('hidden');
            
            // Hide after 3 seconds
            setTimeout(() => {
                productDiv.classList.add('hidden');
            }, 3000);
        }
    }

    // WhatsApp Notifications
    sendWhatsAppNotification(booking, type) {
        const templates = window.systemData.getNotificationTemplates();
        const template = templates[type];
        
        if (!template || !booking.customerPhone) return;

        const room = this.rooms.find(r => r.id === booking.roomId);
        const message = this.formatNotificationMessage(template.message, {
            roomName: room.name,
            duration: booking.duration,
            startTime: new Date(booking.startTime).toLocaleString(),
            timeLeft: this.formatTimeRemaining(booking.timeRemaining),
            totalAmount: booking.totalAmount.toFixed(2)
        });

        // Simulate WhatsApp notification (in real implementation, use WhatsApp API)
        this.addNotification({
            type: 'whatsapp',
            recipient: booking.customerPhone,
            message: message,
            timestamp: new Date()
        });

        console.log(`WhatsApp Message to ${booking.customerPhone}: ${message}`);
    }

    formatNotificationMessage(template, data) {
        return template.replace(/\{([^}]+)\}/g, (match, key) => data[key] || match);
    }

    // Notification System
    addNotification(notification) {
        this.notifications.unshift(notification);
        this.updateNotificationPanel();
    }

    updateNotificationPanel() {
        const panel = document.getElementById('notificationPanel');
        if (!panel) return;

        panel.innerHTML = '';
        
        this.notifications.slice(0, 5).forEach(notification => {
            const item = document.createElement('div');
            item.className = 'bg-gray-800 rounded-lg p-3 text-sm';
            
            let icon = 'fas fa-info-circle';
            let color = 'text-blue-400';
            
            if (notification.type === 'whatsapp') {
                icon = 'fab fa-whatsapp';
                color = 'text-green-400';
            } else if (notification.type === 'error') {
                icon = 'fas fa-exclamation-triangle';
                color = 'text-red-400';
            }
            
            item.innerHTML = `
                <div class="flex items-center space-x-2">
                    <i class="${icon} ${color}"></i>
                    <div class="flex-1 truncate">
                        <div class="font-medium">${notification.message}</div>
                        <div class="text-xs text-gray-400">${new Date(notification.timestamp).toLocaleTimeString()}</div>
                    </div>
                </div>
            `;
            
            panel.appendChild(item);
        });
    }

    // Utility Functions
    formatTimeRemaining(milliseconds) {
        const hours = Math.floor(milliseconds / (1000 * 60 * 60));
        const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((milliseconds % (1000 * 60)) / 1000);
        
        if (hours > 0) {
            return `${hours}h ${minutes}m`;
        } else if (minutes > 0) {
            return `${minutes}m ${seconds}s`;
        } else {
            return `${seconds}s`;
        }
    }

    showNotification(message, type = 'info') {
        this.addNotification({
            type: type,
            message: message,
            timestamp: new Date()
        });

        // Show toast notification
        this.showToast(message, type);
    }

    showToast(message, type) {
        const toast = document.createElement('div');
        toast.className = `fixed top-20 right-6 z-50 px-6 py-3 rounded-lg text-white transition-all duration-300 transform translate-x-full`;
        
        switch (type) {
            case 'success':
                toast.classList.add('bg-green-600');
                break;
            case 'error':
                toast.classList.add('bg-red-600');
                break;
            case 'warning':
                toast.classList.add('bg-yellow-600');
                break;
            default:
                toast.classList.add('bg-blue-600');
        }
        
        toast.textContent = message;
        document.body.appendChild(toast);
        
        // Animate in
        setTimeout(() => {
            toast.classList.remove('translate-x-full');
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            toast.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    closeBookingModal() {
        const modal = document.getElementById('bookingModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    // Real-time Updates
    startRealTimeUpdates() {
        setInterval(() => {
            this.updateStats();
            this.renderRoomGrid();
        }, 5000); // Update every 5 seconds
    }

    // Data Export
    exportData() {
        const data = {
            rooms: this.rooms,
            bookings: this.bookings,
            products: this.products,
            transactions: this.transactions,
            attendance: window.systemData.attendance,
            exportDate: new Date()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `booking-system-export-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('Data exported successfully', 'success');
    }

    // System Refresh
    refreshSystem() {
        this.loadSystemData();
        this.updateStats();
        this.renderRoomGrid();
        this.showNotification('System refreshed', 'info');
    }

    // Quick Booking
    createQuickBooking() {
        const roomType = document.getElementById('quickRoomType').value;
        const customerName = document.getElementById('quickCustomerName').value;
        const customerPhone = document.getElementById('quickCustomerPhone').value;

        if (!roomType || !customerName || !customerPhone) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        // Find available room of selected type
        const availableRoom = this.rooms.find(r => 
            r.type === roomType && r.status === 'available'
        );

        if (!availableRoom) {
            this.showNotification('No available rooms of this type', 'error');
            return;
        }

        this.showBookingModal(availableRoom);
        
        // Pre-fill the form
        document.getElementById('customerName').value = customerName;
        document.getElementById('customerPhone').value = customerPhone;
    }

    // Save system state
    saveSystemState() {
        window.systemData.saveToStorage();
    }
}

// Global system instance
let bookingSystem;

// Global functions for HTML onclick handlers
function initializeDashboard() {
    bookingSystem = new BookingSystem();
    bookingSystem.initializeDashboard();
}

function createQuickBooking() {
    bookingSystem.createQuickBooking();
}

function handleBarcodeScan(event) {
    bookingSystem.handleBarcodeScan(event);
}

function closeBookingModal() {
    bookingSystem.closeBookingModal();
}

function refreshSystem() {
    bookingSystem.refreshSystem();
}

function exportData() {
    bookingSystem.exportData();
}

function updateStats() {
    if (bookingSystem) {
        bookingSystem.updateStats();
    }
}

function renderRoomGrid() {
    if (bookingSystem) {
        bookingSystem.renderRoomGrid();
    }
}

function startRealTimeUpdates() {
    if (bookingSystem) {
        bookingSystem.startRealTimeUpdates();
    }
}

function loadNotifications() {
    if (bookingSystem) {
        bookingSystem.updateNotificationPanel();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize barcode scanner on page load
    const barcodeInput = document.getElementById('barcodeInput');
    if (barcodeInput) {
        barcodeInput.focus();
        barcodeInput.addEventListener('keypress', handleBarcodeScan);
    }
});