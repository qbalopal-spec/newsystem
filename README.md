# Business Booking & Accounting System

A comprehensive integrated platform for room booking, product sales, barcode management, and accounting with 3D visualization and automated notifications.

## 🌟 Features

### 🏢 Room Management
- **Three room types**: Meeting Rooms (5 rooms), Solo Rooms (10 rooms), Social Area (unlimited)
- **Smart pricing**: 6-hour base limit with 1 JD/hour overtime charges
- **Real-time status**: Green (available) / Red (occupied) indicators
- **Automatic timers**: Track session time with overtime calculations
- **Visual layouts**: Cinema-style seat map and 3D visualization

### 📱 Barcode System
- **Product management**: Complete inventory with barcode generation
- **Scanner integration**: USB barcode scanner support via WebUSB API
- **Quick sales**: Instant product lookup and sales processing
- **Stock tracking**: Real-time inventory management
- **Barcode printing**: Generate and print product labels

### 📊 Accounting Dashboard
- **Financial analytics**: Revenue, profit, and transaction tracking
- **Interactive charts**: Plotly.js powered visualizations
- **Sales reports**: Daily, weekly, and monthly statistics
- **Product analytics**: Best-selling items and category performance
- **Room utilization**: Usage patterns and revenue analysis
- **Export capabilities**: JSON data export for external analysis

### 🎨 3D Visualization
- **Immersive experience**: WebGL-powered 3D room layout
- **Interactive navigation**: Mouse controls for rotation and zoom
- **Real-time updates**: Glowing indicators for room status
- **Detailed views**: Click rooms for comprehensive information
- **Atmospheric effects**: Dynamic lighting and animations

### 💬 WhatsApp Integration
- **Automated notifications**: Booking confirmations and reminders
- **Time alerts**: 30-minute and 10-minute warnings
- **Session end notifications**: Automatic billing summaries
- **Customer communication**: Seamless booking experience

### 🎯 Advanced Features
- **Promo code system**: Discount codes and special offers
- **Attendance tracking**: Customer visit history and patterns
- **Multi-user support**: Simultaneous booking management
- **Data persistence**: LocalStorage with export/import
- **Responsive design**: Mobile-friendly interface

## 🛠 Technical Architecture

### Frontend Technologies
- **HTML5/CSS3**: Modern web standards
- **Tailwind CSS**: Utility-first styling
- **JavaScript ES6+**: Modern JavaScript features
- **WebGL/Three.js**: 3D visualization
- **Plotly.js**: Interactive charts and graphs

### Data Management
- **LocalStorage**: Client-side data persistence
- **JSON**: Structured data format
- **Real-time updates**: Live status synchronization
- **Auto-save**: Automatic data backup

### Visual Effects
- **Vanta.js**: Animated backgrounds
- **Custom animations**: Smooth transitions and hover effects
- **Glass morphism**: Modern UI design trends
- **Responsive layouts**: Mobile-first approach

## 📁 File Structure

```
/output/
├── index.html              # Main dashboard
├── rooms.html              # Room management
├── products.html           # Product & barcode system
├── accounting.html         # Financial dashboard
├── 3d-view.html           # 3D room visualization
├── main.js                # Core application logic
├── database-schema.js     # Data management system
└── README.md             # Documentation
```

## 🚀 Getting Started

### 1. System Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional but recommended)
- USB barcode scanner (for full barcode functionality)

### 2. Installation
1. Download all files to a local directory
2. Start a local web server:
   ```bash
   python -m http.server 8000
   ```
3. Open browser and navigate to `http://localhost:8000`

### 3. Initial Setup
1. **Add Products**: Navigate to Products page and add your inventory
2. **Generate Barcodes**: Create barcodes for all products
3. **Configure Rooms**: Rooms are pre-configured but can be customized
4. **Test System**: Create test bookings and scan products

## 💼 Business Logic

### Room Pricing
- **Meeting Rooms**: 15 JOD base price (6 hours)
- **Solo Rooms**: 8 JOD base price (6 hours)
- **Social Area**: Free access
- **Overtime**: 1 JOD per additional hour

### Barcode System
- **Product Categories**: Beverages, Food, Snacks, Equipment, Supplies
- **Price Range**: Flexible pricing with tax calculations
- **Stock Management**: Automatic inventory updates
- **Sales Tracking**: Complete transaction history

### Notification System
- **Booking Confirmation**: Immediate WhatsApp message
- **Time Reminders**: 30-minute and 10-minute warnings
- **Session End**: Automatic billing notification
- **Attendance**: Visit history tracking

## 📊 Analytics & Reporting

### Key Metrics
- Total revenue and profit tracking
- Room utilization rates
- Product sales performance
- Customer attendance patterns
- Peak hours analysis

### Visual Reports
- Revenue trend charts
- Product sales pie charts
- Room utilization bar charts
- Payment method distribution
- Top-performing products

### Export Features
- Complete data export in JSON format
- Custom date range selection
- Transaction history reports
- Financial summaries

## 🔧 Customization

### Adding Products
1. Navigate to Products page
2. Click "Add Product" button
3. Fill in product details
4. Generate or enter barcode
5. Save product

### Managing Rooms
1. Navigate to Rooms page
2. View room details and status
3. Create bookings for available rooms
4. Monitor active sessions
5. End sessions when complete

### Setting Up Barcode Scanner
1. Connect USB barcode scanner to computer
2. Navigate to Products page
3. Click "Barcode Scanner" button
4. Scan products to test functionality
5. Products will be automatically added to sales

## 🎨 Design Features

### Visual Effects
- **Animated Backgrounds**: Vanta.js powered environments
- **Glass Morphism**: Modern transparent UI elements
- **Smooth Animations**: CSS transitions and transforms
- **3D Visualization**: Interactive room layouts
- **Responsive Design**: Mobile-optimized interface

### User Experience
- **Intuitive Navigation**: Clear menu structure
- **Real-time Feedback**: Instant status updates
- **Contextual Help**: Informative tooltips and guides
- **Error Handling**: Graceful error management
- **Loading States**: Visual feedback for operations

## 🔒 Security & Reliability

### Data Protection
- Client-side data storage
- No external dependencies for core functionality
- Input validation and sanitization
- Error handling and recovery

### System Reliability
- Auto-save functionality
- Data export/import capabilities
- Offline operation support
- Browser compatibility

## 📞 Support

### Common Issues
1. **Barcode scanner not working**: Ensure WebUSB API support
2. **3D view not loading**: Check WebGL compatibility
3. **Data not saving**: Verify browser LocalStorage support
4. **Notifications not sending**: WhatsApp API integration required

### Troubleshooting
- Clear browser cache and reload
- Check browser console for errors
- Verify all files are properly loaded
- Test in different browsers

## 🔄 Updates & Maintenance

### Regular Tasks
- Export data backups regularly
- Update product inventory
- Monitor room utilization
- Review financial reports

### System Updates
- Check for new features
- Update product catalog
- Review pricing strategies
- Analyze business metrics

## 📈 Business Benefits

### Efficiency Gains
- Automated booking management
- Streamlined checkout process
- Real-time inventory tracking
- Comprehensive reporting

### Revenue Optimization
- Dynamic pricing strategies
- Upselling opportunities
- Customer behavior analysis
- Performance tracking

### Customer Experience
- Seamless booking process
- Automated notifications
- Transparent pricing
- Professional interface

---

**Built with ❤️ for modern business management**

*This system provides a complete solution for room booking, product sales, and accounting management with cutting-edge web technologies and intuitive user experience.*