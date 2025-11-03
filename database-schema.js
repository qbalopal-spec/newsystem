// Business Booking & Accounting System - Data Schema
class SystemData {
    constructor() {
        this.initializeData();
    }

    initializeData() {
        // Room Types and Configuration
        this.roomTypes = {
            meeting: {
                name: 'Meeting Room',
                count: 5,
                baseHours: 6,
                overtimeRate: 1.0, // JD per hour
                color: '#ef4444'
            },
            solo: {
                name: 'Solo Room', 
                count: 10,
                baseHours: 6,
                overtimeRate: 1.0, // JD per hour
                color: '#3b82f6'
            },
            social: {
                name: 'Social Area',
                count: 1,
                baseHours: null, // Unlimited
                overtimeRate: 0,
                color: '#10b981'
            }
        };

        // Initialize Rooms
        this.rooms = this.generateRooms();
        
        // Sample Products with Barcodes
        this.products = [
            { id: 'P001', name: 'Coffee', barcode: '123456789012', price: 2.5, stock: 50, category: 'Beverages' },
            { id: 'P002', name: 'Tea', barcode: '123456789013', price: 1.5, stock: 30, category: 'Beverages' },
            { id: 'P003', name: 'Sandwich', barcode: '123456789014', price: 4.0, stock: 20, category: 'Food' },
            { id: 'P004', name: 'Cake', barcode: '123456789015', price: 3.5, stock: 15, category: 'Food' },
            { id: 'P005', name: 'Water', barcode: '123456789016', price: 1.0, stock: 100, category: 'Beverages' },
            { id: 'P006', name: 'Juice', barcode: '123456789017', price: 2.0, stock: 25, category: 'Beverages' },
            { id: 'P007', name: 'Snacks', barcode: '123456789018', price: 1.5, stock: 40, category: 'Snacks' },
            { id: 'P008', name: 'Laptop Rental', barcode: '123456789019', price: 5.0, stock: 8, category: 'Equipment' },
            { id: 'P009', name: 'Projector', barcode: '123456789020', price: 10.0, stock: 3, category: 'Equipment' },
            { id: 'P010', name: 'Whiteboard', barcode: '123456789021', price: 3.0, stock: 5, category: 'Equipment' }
        ];

        // Promo Codes
        this.promoCodes = [
            { code: 'WELCOME5', discount: 5.0, type: 'fixed', active: true, usage: 0 },
            { code: 'SAVE20', discount: 0.20, type: 'percentage', active: true, usage: 0 },
            { code: 'VIP3', discount: 3.0, type: 'fixed', active: true, usage: 0 }
        ];

        // Bookings Storage
        this.bookings = [];
        
        // Sales Transactions
        this.transactions = [];
        
        // User Attendance Records
        this.attendance = [];
        
        // System Settings
        this.settings = {
            currency: 'JOD',
            timezone: 'Asia/Amman',
            notificationEnabled: true,
            autoOvertime: true,
            taxRate: 0.16 // 16% tax
        };

        this.loadFromStorage();
    }

    generateRooms() {
        const rooms = [];
        let roomId = 1;

        // Generate Meeting Rooms
        for (let i = 1; i <= this.roomTypes.meeting.count; i++) {
            rooms.push({
                id: `M${i}`,
                type: 'meeting',
                name: `Meeting Room ${i}`,
                status: 'available',
                basePrice: 15.0, // Base price for 6 hours
                currentBooking: null,
                position: { x: (i-1) % 3, y: Math.floor((i-1)/3) },
                capacity: 8,
                amenities: ['Projector', 'Whiteboard', 'WiFi', 'AC']
            });
        }

        // Generate Solo Rooms
        for (let i = 1; i <= this.roomTypes.solo.count; i++) {
            rooms.push({
                id: `S${i}`,
                type: 'solo',
                name: `Solo Room ${i}`,
                status: 'available',
                basePrice: 8.0, // Base price for 6 hours
                currentBooking: null,
                position: { x: (i-1) % 5, y: Math.floor((i-1)/5) + 2 },
                capacity: 1,
                amenities: ['WiFi', 'AC', 'Power Outlet']
            });
        }

        // Generate Social Area
        rooms.push({
            id: 'SO1',
            type: 'social',
            name: 'Social Area',
            status: 'available',
            basePrice: 0.0, // Free
            currentBooking: null,
            position: { x: 3, y: 0 },
            capacity: 30,
            amenities: ['WiFi', 'AC', 'Coffee Machine', 'Comfortable Seating']
        });

        return rooms;
    }

    // Data Persistence Methods
    saveToStorage() {
        localStorage.setItem('bookingSystem', JSON.stringify({
            rooms: this.rooms,
            bookings: this.bookings,
            products: this.products,
            transactions: this.transactions,
            attendance: this.attendance,
            promoCodes: this.promoCodes,
            settings: this.settings
        }));
    }

    loadFromStorage() {
        const saved = localStorage.getItem('bookingSystem');
        if (saved) {
            const data = JSON.parse(saved);
            Object.assign(this, data);
        }
    }

    // Booking Management
    createBooking(roomId, customerInfo, duration = 6) {
        const room = this.rooms.find(r => r.id === roomId);
        if (!room || room.status !== 'available') {
            throw new Error('Room not available');
        }

        const booking = {
            id: this.generateId('BK'),
            roomId: roomId,
            customerName: customerInfo.name,
            customerPhone: customerInfo.phone,
            startTime: new Date(),
            duration: duration,
            status: 'active',
            products: [],
            promoCode: null,
            totalAmount: 0,
            timeRemaining: duration * 60 * 60 * 1000, // milliseconds
            notificationsSent: []
        };

        // Calculate base price
        const roomType = this.roomTypes[room.type];
        if (roomType.baseHours) {
            booking.basePrice = room.basePrice;
        } else {
            booking.basePrice = 0;
        }

        this.bookings.push(booking);
        room.status = 'occupied';
        room.currentBooking = booking.id;
        
        this.saveToStorage();
        return booking;
    }

    // Product Management
    addProduct(productData) {
        const product = {
            id: this.generateId('P'),
            name: productData.name,
            barcode: productData.barcode,
            price: parseFloat(productData.price),
            stock: parseInt(productData.stock),
            category: productData.category,
            createdAt: new Date()
        };
        
        this.products.push(product);
        this.saveToStorage();
        return product;
    }

    // Barcode Lookup
    findProductByBarcode(barcode) {
        return this.products.find(p => p.barcode === barcode);
    }

    // Transaction Management
    createTransaction(bookingId, items, promoCode = null) {
        const booking = this.bookings.find(b => b.id === bookingId);
        if (!booking) throw new Error('Booking not found');

        let subtotal = 0;
        const transactionItems = [];

        // Calculate room charges
        const room = this.rooms.find(r => r.id === booking.roomId);
        const roomType = this.roomTypes[room.type];
        
        let roomCharge = 0;
        if (roomType.baseHours) {
            const usedHours = (Date.now() - new Date(booking.startTime).getTime()) / (1000 * 60 * 60);
            if (usedHours <= roomType.baseHours) {
                roomCharge = booking.basePrice;
            } else {
                const overtimeHours = usedHours - roomType.baseHours;
                roomCharge = booking.basePrice + (overtimeHours * roomType.overtimeRate);
            }
        }

        // Add products
        items.forEach(item => {
            const product = this.products.find(p => p.id === item.id);
            if (product && product.stock >= item.quantity) {
                const itemTotal = product.price * item.quantity;
                subtotal += itemTotal;
                transactionItems.push({
                    productId: product.id,
                    name: product.name,
                    quantity: item.quantity,
                    unitPrice: product.price,
                    total: itemTotal
                });
                
                // Update stock
                product.stock -= item.quantity;
            }
        });

        // Apply promo code
        let discount = 0;
        if (promoCode) {
            const promo = this.promoCodes.find(p => p.code === promoCode && p.active);
            if (promo) {
                if (promo.type === 'fixed') {
                    discount = promo.discount;
                } else {
                    discount = subtotal * promo.discount;
                }
                promo.usage++;
            }
        }

        const tax = (subtotal - discount) * this.settings.taxRate;
        const total = subtotal - discount + tax + roomCharge;

        const transaction = {
            id: this.generateId('TXN'),
            bookingId: bookingId,
            items: transactionItems,
            roomCharge: roomCharge,
            subtotal: subtotal,
            discount: discount,
            tax: tax,
            total: total,
            promoCode: promoCode,
            timestamp: new Date(),
            status: 'completed'
        };

        this.transactions.push(transaction);
        booking.totalAmount = total;
        booking.products = transactionItems;
        
        this.saveToStorage();
        return transaction;
    }

    // Analytics and Reporting
    getDailyStats(date = new Date()) {
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        const dayTransactions = this.transactions.filter(t => {
            const txnDate = new Date(t.timestamp);
            return txnDate >= startOfDay && txnDate <= endOfDay;
        });

        const dayBookings = this.bookings.filter(b => {
            const bookingDate = new Date(b.startTime);
            return bookingDate >= startOfDay && bookingDate <= endOfDay;
        });

        return {
            totalRevenue: dayTransactions.reduce((sum, t) => sum + t.total, 0),
            totalTransactions: dayTransactions.length,
            totalBookings: dayBookings.length,
            averageTransactionValue: dayTransactions.length > 0 ? 
                dayTransactions.reduce((sum, t) => sum + t.total, 0) / dayTransactions.length : 0,
            roomUtilization: this.calculateRoomUtilization(dayBookings),
            productSales: this.calculateProductSales(dayTransactions)
        };
    }

    calculateRoomUtilization(bookings) {
        const utilization = {};
        this.rooms.forEach(room => {
            const roomBookings = bookings.filter(b => b.roomId === room.id);
            utilization[room.id] = {
                bookings: roomBookings.length,
                totalHours: roomBookings.reduce((sum, b) => sum + b.duration, 0)
            };
        });
        return utilization;
    }

    calculateProductSales(transactions) {
        const productSales = {};
        transactions.forEach(transaction => {
            transaction.items.forEach(item => {
                if (!productSales[item.productId]) {
                    productSales[item.productId] = {
                        name: item.name,
                        quantity: 0,
                        revenue: 0
                    };
                }
                productSales[item.productId].quantity += item.quantity;
                productSales[item.productId].revenue += item.total;
            });
        });
        return productSales;
    }

    // Attendance Tracking
    recordAttendance(customerPhone, customerName) {
        const today = new Date().toDateString();
        let record = this.attendance.find(a => 
            a.customerPhone === customerPhone && 
            new Date(a.date).toDateString() === today
        );

        if (!record) {
            record = {
                id: this.generateId('ATT'),
                customerPhone: customerPhone,
                customerName: customerName,
                date: new Date(),
                visits: 0,
                totalSpent: 0
            };
            this.attendance.push(record);
        }

        record.visits++;
        record.lastVisit = new Date();
        
        this.saveToStorage();
        return record;
    }

    // Utility Methods
    generateId(prefix) {
        return prefix + Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // WhatsApp Notification Templates
    getNotificationTemplates() {
        return {
            bookingConfirmation: {
                message: `Booking Confirmed! 🎉\n\nRoom: {roomName}\nTime: {duration} hours\nStart: {startTime}\n\nThank you for choosing our services!`,
                timing: 'immediate'
            },
            timeWarning: {
                message: `⏰ Time Reminder\n\nYour booking for {roomName} ends in {timeLeft}\n\nAdditional hours: 1 JD/hour`,
                timing: '30min_before'
            },
            sessionEnd: {
                message: `Session Ended 📋\n\nRoom: {roomName}\nTotal: {totalAmount} JD\n\nThank you! Visit us again!`,
                timing: 'immediate'
            }
        };
    }
}

// Initialize global system data
window.systemData = new SystemData();