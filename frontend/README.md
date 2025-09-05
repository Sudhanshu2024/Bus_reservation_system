# Bus Management System - Frontend

A modern, responsive React.js frontend for the Bus Management System, providing an intuitive user interface for both customers and administrators.

## 🚀 Features

### Customer Features
- **User Authentication**: Secure login and registration system
- **Trip Search**: Search for bus trips by source, destination, and date
- **Seat Selection**: Interactive seat layout with real-time availability
- **Booking Management**: Complete booking process with passenger details
- **Payment Integration**: Secure payment processing
- **Booking History**: View and manage all bookings
- **E-ticket Generation**: Digital tickets for easy access

### Admin Features
- **Dashboard Overview**: Real-time statistics and metrics
- **Bus Management**: Add, edit, and delete buses
- **Route Management**: Manage bus routes and schedules
- **Trip Scheduling**: Create and manage trip schedules
- **Reports & Analytics**: Comprehensive reporting system
- **User Management**: Monitor user activities

## 🛠️ Technology Stack

- **React.js 18**: Modern React with hooks and functional components
- **React Router v6**: Client-side routing
- **React Bootstrap**: UI components based on Bootstrap 5
- **Axios**: HTTP client for API communication
- **Context API**: State management for authentication
- **CSS3**: Custom styling with responsive design

## 📁 Project Structure

```
frontend/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Login.js          # User authentication
│   │   ├── Register.js       # User registration
│   │   ├── Dashboard.js      # Main dashboard
│   │   ├── Navbar.js         # Navigation component
│   │   ├── TripSearch.js     # Trip search functionality
│   │   ├── SeatSelection.js  # Seat selection interface
│   │   ├── Booking.js        # Booking process
│   │   └── AdminDashboard.js # Admin panel
│   ├── contexts/
│   │   └── AuthContext.js    # Authentication context
│   ├── App.js                # Main application component
│   ├── App.css               # Global styles
│   └── index.js              # Application entry point
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Backend services running (see main project README)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bus-management-system/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `build/` directory.

## 🔧 Configuration

### Environment Variables
The frontend is configured to proxy API requests to the backend API Gateway at `http://localhost:8080`.

### API Endpoints
The application communicates with the following backend services:
- **Authentication**: `/api/v1/auth/*`
- **Bus Management**: `/api/v1/buses/*`
- **Route Management**: `/api/v1/routes/*`
- **Trip Management**: `/api/v1/trips/*`
- **Booking Management**: `/api/v1/bookings/*`
- **Payment Processing**: `/api/v1/payments/*`
- **Reports**: `/api/v1/reports/*`

## 🎨 UI Components

### Authentication Components
- **Login**: User login form with validation
- **Register**: User registration with comprehensive form validation

### Core Components
- **Dashboard**: Main user interface with quick actions and statistics
- **TripSearch**: Advanced trip search with filters
- **SeatSelection**: Interactive seat layout visualization
- **Booking**: Complete booking workflow

### Admin Components
- **AdminDashboard**: Comprehensive admin interface with tabs
- **Management Tables**: CRUD operations for buses, routes, and trips
- **Reports**: Analytics and performance metrics

## 🔐 Authentication

The application uses JWT-based authentication with the following features:
- Secure token storage in localStorage
- Automatic token refresh
- Protected routes based on user roles
- Role-based access control (ADMIN/CUSTOMER)

### User Roles
- **CUSTOMER**: Can search trips, book seats, and manage bookings
- **ADMIN**: Full access to all system features and management

## 📱 Responsive Design

The frontend is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile devices
- Various screen sizes and orientations

## 🎯 Key Features

### Trip Search
- Advanced filtering by source, destination, and date
- Real-time availability updates
- Route suggestions and autocomplete
- Fare comparison and display

### Seat Selection
- Interactive bus seat layout
- Real-time seat status updates
- Multiple seat selection
- Visual feedback for different seat states

### Booking Process
- Multi-step booking workflow
- Passenger information collection
- Seat confirmation
- Payment integration
- Booking confirmation

### Admin Management
- Comprehensive dashboard with statistics
- CRUD operations for all entities
- Real-time data updates
- Performance monitoring

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 📦 Build and Deployment

### Development Build
```bash
npm start
```

### Production Build
```bash
npm run build
```

### Docker Deployment
```bash
# Build Docker image
docker build -t bus-management-frontend .

# Run container
docker run -p 3000:3000 bus-management-frontend
```

## 🔧 Development

### Code Style
- Follow React best practices
- Use functional components with hooks
- Implement proper error handling
- Add comprehensive comments
- Follow consistent naming conventions

### State Management
- Use React Context for global state
- Local state for component-specific data
- Proper state updates and immutability

### Error Handling
- Comprehensive error boundaries
- User-friendly error messages
- Proper API error handling
- Loading states and feedback

## 🚨 Troubleshooting

### Common Issues

1. **API Connection Errors**
   - Ensure backend services are running
   - Check API Gateway configuration
   - Verify proxy settings in package.json

2. **Authentication Issues**
   - Clear localStorage and re-login
   - Check JWT token expiration
   - Verify backend auth service

3. **Build Errors**
   - Clear node_modules and reinstall
   - Check Node.js version compatibility
   - Verify all dependencies

### Performance Optimization
- Lazy loading for routes
- Optimized bundle splitting
- Efficient re-renders
- Proper memoization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
1. Check the troubleshooting section
2. Review the main project documentation
3. Check backend service logs
4. Verify API endpoints with Swagger UI

## 🔄 Updates and Maintenance

- Regular dependency updates
- Security patches
- Performance improvements
- Feature enhancements
- Bug fixes and improvements

---

**Note**: This frontend application is designed to work with the Bus Management System backend microservices. Ensure all backend services are properly configured and running before using the frontend.





