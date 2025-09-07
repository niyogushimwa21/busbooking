# Overview

BusBooking is a full-stack bus reservation system built with Angular 18 frontend and Spring Boot backend. The application provides a modern, professional interface for users to search, book, and manage bus trips, while offering comprehensive administrative tools for trip management. The system features user authentication, trip browsing with advanced search capabilities, booking management, and a complete admin panel for managing bus routes and schedules.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: Angular 18 with standalone components architecture
- **Component Structure**: Modular design with feature-based components (trips, bookings, admin, authentication)
- **Styling**: Custom CSS with gradient-based professional design system and responsive layouts
- **State Management**: RxJS-based service layer with BehaviorSubject for user state management
- **Routing**: Angular Router with route guards for admin access protection
- **HTTP Communication**: Angular HttpClient with proxy configuration for backend integration

## Backend Integration
- **API Communication**: RESTful API calls to Spring Boot backend running on port 8080
- **Proxy Configuration**: Development proxy setup to handle CORS and route API calls
- **Authentication**: JWT-based authentication with role-based access control (USER/ADMIN)
- **Error Handling**: Comprehensive error handling with user-friendly messages and fallback states

## Authentication & Authorization
- **User Authentication**: JWT token-based system with login/register functionality
- **Role-Based Access**: Separate user and admin roles with protected routes
- **Admin Guard**: Route protection using Angular guards for admin-only sections
- **Session Management**: Token storage and automatic session validation

## Data Management
- **Services Layer**: Dedicated services for trips, bookings, and authentication
- **Type Safety**: TypeScript interfaces for all data models (Trip, Booking, User)
- **State Management**: Reactive streams using RxJS observables for data flow
- **Caching**: Component-level data caching to reduce API calls

## UI/UX Design
- **Design System**: Professional gradient-based color scheme with consistent branding
- **Responsive Design**: Mobile-first approach with flexible grid systems
- **Interactive Elements**: Smooth transitions, hover effects, and loading states
- **Accessibility**: Semantic HTML structure with proper ARIA labels and navigation

# External Dependencies

## Frontend Dependencies
- **Angular Framework**: Angular 18 core packages for application structure
- **RxJS**: Reactive programming library for handling asynchronous operations
- **TypeScript**: Type-safe JavaScript development with strict configuration
- **Angular CLI**: Development tooling for building and serving the application

## Backend Dependencies
- **Spring Boot API**: RESTful backend service for data management and business logic
- **MySQL Database**: Relational database for persistent data storage (trips, bookings, users)
- **JWT Authentication**: Token-based authentication system integration

## Development Tools
- **Proxy Configuration**: Development proxy for seamless frontend-backend integration
- **Angular DevKit**: Build tools and development server capabilities
- **Testing Framework**: Jasmine and Karma for unit testing capabilities

## Third-Party Integrations
- **Database Connection**: MySQL database integration with automatic table creation
- **HTTP Client**: Native Angular HTTP client for API communication
- **Local Storage**: Browser storage for session management and user preferences