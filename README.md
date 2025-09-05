# Bus Management System - Microservices Architecture

## Project Overview
A comprehensive bus ticket reservation system built with microservices architecture, featuring real-time seat availability, secure payments, and role-based access control.

## Technology Stack

### Backend (Microservices)
- **Framework**: Spring Boot 3.x
- **Database**: MySQL 8.0
- **Authentication**: JWT with Spring Security
- **API Documentation**: Swagger/OpenAPI
- **Service Discovery**: Eureka Server
- **API Gateway**: Spring Cloud Gateway
- **Configuration**: Spring Cloud Config
- **Build Tool**: Maven

### Frontend
- **Framework**: React.js 18
- **UI Library**: Bootstrap 5
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Routing**: React Router v6

## Microservices Architecture

### 1. API Gateway Service
- **Port**: 8080
- **Purpose**: Centralized routing, authentication, and rate limiting
- **Features**: JWT validation, request/response transformation

### 2. Authentication Service
- **Port**: 8081
- **Purpose**: User management and JWT authentication
- **Features**: Login, registration, role-based access control

### 3. Bus Management Service
- **Port**: 8082
- **Purpose**: Bus and route management
- **Features**: CRUD operations for buses, routes, and seat layouts

### 4. Trip Service
- **Port**: 8083
- **Purpose**: Trip scheduling and seat inventory
- **Features**: Trip creation, search, seat availability

### 5. Booking Service
- **Port**: 8084
- **Purpose**: Booking and seat reservation
- **Features**: Seat holding, booking confirmation, cancellations

### 6. Payment Service
- **Port**: 8085
- **Purpose**: Payment processing
- **Features**: Payment gateway integration, transaction management

### 7. Notification Service
- **Port**: 8086
- **Purpose**: Email/SMS notifications
- **Features**: Booking confirmations, payment receipts, cancellations

### 8. Report Service
- **Port**: 8087
- **Purpose**: Analytics and reporting
- **Features**: Sales reports, occupancy analytics, route performance

### 9. Service Discovery (Eureka)
- **Port**: 8761
- **Purpose**: Service registration and discovery

### 10. Config Server
- **Port**: 8888
- **Purpose**: Centralized configuration management

## Project Structure
```
bus-management-system/
├── api-gateway/
├── auth-service/
├── bus-service/
├── trip-service/
├── booking-service/
├── payment-service/
├── notification-service/
├── report-service/
├── eureka-server/
├── config-server/
├── frontend/
├── docker-compose.yml
└── README.md
```

## Setup Instructions

### Prerequisites
- Java 17 or higher
- Maven 3.8+
- Node.js 18+
- MySQL 8.0
- Eclipse IDE (for backend development)

### Backend Setup (Eclipse IDE)
1. Import each microservice as Maven project
2. Configure MySQL database
3. Update application.properties for each service
4. Start services in order: Config Server → Eureka → API Gateway → Other Services

### Frontend Setup
1. Navigate to frontend directory
2. Run `npm install`
3. Run `npm start`

## API Documentation
- Swagger UI: http://localhost:8080/swagger-ui/
- Eureka Dashboard: http://localhost:8761

## Features
- Real-time seat availability
- Secure JWT authentication
- Role-based access control (Admin/Customer)
- Payment processing
- E-ticket generation with QR codes
- Email/SMS notifications
- Comprehensive reporting
- Responsive UI with Bootstrap

## Security Features
- BCrypt password hashing
- JWT token-based authentication
- Role-based authorization
- Input validation and sanitization
- Rate limiting
- HTTPS support

## Database Design
- Normalized 3NF database design
- Separate databases per microservice
- Audit trails for all transactions
- Immutable ticket numbers
