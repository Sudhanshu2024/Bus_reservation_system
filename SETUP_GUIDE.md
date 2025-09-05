# Bus Management System - Setup Guide

## Prerequisites

Before setting up the Bus Management System, ensure you have the following installed:

### For Backend Development (Eclipse IDE)
- **Java 17** or higher
- **Maven 3.8+**
- **MySQL 8.0**
- **Eclipse IDE** with Spring Boot plugins
- **Git**

### For Frontend Development
- **Node.js 18+**
- **npm** or **yarn**

### For Docker Deployment
- **Docker Desktop**
- **Docker Compose**

## Project Structure

```
bus-management-system/
├── api-gateway/           # API Gateway Service (Port: 8080)
├── auth-service/          # Authentication Service (Port: 8081)
├── bus-service/           # Bus Management Service (Port: 8082)
├── trip-service/          # Trip Service (Port: 8083)
├── booking-service/       # Booking Service (Port: 8084)
├── payment-service/       # Payment Service (Port: 8085)
├── notification-service/  # Notification Service (Port: 8086)
├── report-service/        # Report Service (Port: 8087)
├── eureka-server/         # Service Discovery (Port: 8761)
├── config-server/         # Config Server (Port: 8888)
├── frontend/              # React Frontend (Port: 3000)
├── docker-compose.yml     # Docker deployment
└── README.md
```

## Setup Instructions

### Option 1: Eclipse IDE Setup (Recommended for Development)

#### 1. Database Setup
```sql
-- Create databases for each microservice
CREATE DATABASE bus_auth_db;
CREATE DATABASE bus_management_db;
CREATE DATABASE bus_trip_db;
CREATE DATABASE bus_booking_db;
CREATE DATABASE bus_payment_db;
CREATE DATABASE bus_notification_db;
CREATE DATABASE bus_report_db;
```

#### 2. Import Projects to Eclipse
1. Open Eclipse IDE
2. Go to `File` → `Import` → `Maven` → `Existing Maven Projects`
3. Select the root directory: `bus-management-system`
4. Import all microservices as separate projects

#### 3. Configure Database Connections
Update the database credentials in each service's `application.yml`:
```yaml
spring:
  datasource:
    username: your_mysql_username
    password: your_mysql_password
```

#### 4. Start Services in Order
1. **Config Server** (Port: 8888)
   - Right-click on `config-server` project
   - Run as `Spring Boot App`

2. **Eureka Server** (Port: 8761)
   - Right-click on `eureka-server` project
   - Run as `Spring Boot App`

3. **API Gateway** (Port: 8080)
   - Right-click on `api-gateway` project
   - Run as `Spring Boot App`

4. **Other Services** (Ports: 8081-8087)
   - Start each service in any order
   - They will automatically register with Eureka

#### 5. Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Option 2: Docker Setup (Recommended for Production)

#### 1. Build and Run with Docker Compose
```bash
# Build all services
docker-compose build

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

#### 2. Access Services
- **Frontend**: http://localhost:3000
- **API Gateway**: http://localhost:8080
- **Eureka Dashboard**: http://localhost:8761
- **Swagger UI**: http://localhost:8080/swagger-ui/

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login

### Bus Management
- `GET /api/v1/buses` - Get all buses
- `POST /api/v1/buses` - Create new bus
- `PUT /api/v1/buses/{id}` - Update bus
- `DELETE /api/v1/buses/{id}` - Delete bus

### Route Management
- `GET /api/v1/routes` - Get all routes
- `POST /api/v1/routes` - Create new route
- `GET /api/v1/routes/search` - Search routes

### Trip Management
- `GET /api/v1/trips` - Get all trips
- `POST /api/v1/trips` - Create new trip
- `GET /api/v1/trips/search` - Search trips
- `GET /api/v1/trips/{id}/seats` - Get trip seats

## Default Users

### Admin User
- Username: `admin`
- Password: `admin123`
- Role: `ADMIN`

### Customer User
- Username: `customer`
- Password: `customer123`
- Role: `CUSTOMER`

## Features

### Customer Features
- User registration and login
- Search for bus trips
- Seat selection
- Booking and payment
- E-ticket generation
- Booking history

### Admin Features
- Bus and route management
- Trip scheduling
- Seat layout management
- Booking management
- Reports and analytics
- User management

## Troubleshooting

### Common Issues

#### 1. Database Connection Issues
- Ensure MySQL is running
- Check database credentials
- Verify database exists

#### 2. Service Discovery Issues
- Ensure Eureka Server is running
- Check service registration in Eureka dashboard
- Verify service names in application.yml

#### 3. CORS Issues
- Check API Gateway configuration
- Verify frontend proxy settings

#### 4. JWT Token Issues
- Check JWT secret configuration
- Verify token expiration settings
- Ensure proper authorization headers

### Logs and Monitoring
- **Eureka Dashboard**: http://localhost:8761
- **Service Health**: http://localhost:8080/actuator/health
- **Service Logs**: Check individual service logs in Eclipse or Docker

## Development Guidelines

### Code Standards
- Follow Spring Boot best practices
- Use proper exception handling
- Implement comprehensive logging
- Write unit tests for services
- Use meaningful variable names

### Security Guidelines
- Use BCrypt for password hashing
- Implement proper JWT validation
- Use HTTPS in production
- Implement rate limiting
- Validate all inputs

### Performance Guidelines
- Use connection pooling
- Implement caching where appropriate
- Optimize database queries
- Use async processing for heavy operations
- Monitor service performance

## Deployment

### Production Deployment
1. Set up production database
2. Configure environment variables
3. Set up SSL certificates
4. Configure load balancer
5. Set up monitoring and logging
6. Deploy using Docker or cloud platform

### Environment Variables
```bash
# Database
DB_HOST=your_db_host
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRATION=86400000

# Service URLs
EUREKA_URL=http://localhost:8761/eureka/
CONFIG_URL=http://localhost:8888
```

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review service logs
3. Check Eureka dashboard for service status
4. Verify API endpoints with Swagger UI
5. Test individual services independently

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.
