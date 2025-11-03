# Business Booking & Accounting System Architecture

## System Overview
Comprehensive integrated platform for room booking, product sales, barcode management, and accounting with 3D visualization and automated notifications.

## Core Modules

### 1. Room Management System
- **Meeting Rooms**: 5 rooms, 6-hour limit, 1 JD/hour overtime
- **Solo Rooms**: 10 rooms, 6-hour limit, 1 JD/hour overtime  
- **Social Area**: Unlimited access
- Real-time status tracking (available/booked)
- Automatic timer and pricing calculations
- Visual status indicators (green/red)

### 2. Booking Interface
- Cinema-style seat map layout
- Real-time room availability
- Timer display for active sessions
- Product purchase integration
- WhatsApp notification system

### 3. 3D Visualization
- WebGL-based 3D room layout
- Glowing green (available) / red (occupied) indicators
- Interactive room selection
- Real-time status updates

### 4. Product & Barcode System
- Barcode generation for products
- USB barcode scanner integration
- Product inventory management
- Price calculation integration
- Sales tracking

### 5. Accounting Dashboard
- Daily sales statistics
- Profit/loss calculations
- Best-selling items analysis
- Financial reporting
- Business metrics

### 6. Promo Code System
- Discount code generation
- Percentage/fixed amount discounts
- Usage tracking
- Automatic application

### 7. Notification System
- WhatsApp integration
- Session end alerts
- Booking confirmations
- Time remaining notifications
- Attendance tracking

## Technical Architecture

### Frontend Technologies
- HTML5/CSS3 with Tailwind CSS
- JavaScript ES6+
- WebGL for 3D visualization
- WebUSB API for barcode scanner
- WhatsApp Web API integration

### Data Management
- LocalStorage for session data
- JSON-based data persistence
- Real-time state management
- Export/import functionality

### Visual Design
- Modern professional interface
- Smooth animations and transitions
- Responsive design
- Dark theme with accent colors
- Cinematic visual effects

## File Structure
```
/output/
├── index.html              # Main dashboard
├── rooms.html              # Room booking interface  
├── products.html           # Product management
├── accounting.html         # Financial dashboard
├── 3d-view.html           # 3D room visualization
├── main.js                # Core application logic
├── resources/             # Assets folder
│   ├── room-layouts/      # 3D room models
│   ├── product-images/    # Product photos
│   └── icons/            # System icons
└── README.md             # Documentation
```

## Key Features Implementation

### Real-time Updates
- WebSocket-like polling for status updates
- Automatic timer decrements
- Live pricing calculations
- Instant notification delivery

### Data Persistence
- Browser localStorage for offline capability
- Session recovery functionality
- Automatic backup system
- Data export capabilities

### User Experience
- Intuitive drag-and-drop interfaces
- Contextual help system
- Keyboard shortcuts
- Mobile-responsive design

## Security & Reliability
- Input validation and sanitization
- Error handling and recovery
- Data integrity checks
- Session timeout management