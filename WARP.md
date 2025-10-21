# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Project Setup
```bash
npm install
```

### Running the Application
```bash
# Development mode (with nodemon for auto-restart)
npm run dev

# Production mode
npm start
```

### Testing
```bash
npm test
```

## Project Architecture

This is a Node.js Express.js CRUD API project with a modular architecture design. The project is currently minimal with scaffolded structure.

### Current Structure
- **src/app.js**: Main application entry point with basic Express setup
- **package.json**: Dependencies include Express.js for the web framework, nodemon for development, and Jest for testing
- **Architecture directories**: controllers/, models/, routes/, middleware/, config/, tests/, docs/ (currently empty but part of planned structure)

### Framework and Dependencies
- **Express.js 4.18.2**: Web application framework
- **Jest 29.5.0**: Testing framework (dev dependency)
- **nodemon 3.0.1**: Development tool for auto-restarting server (dev dependency)

### Port Configuration
- Default port: 3000 (configurable via PORT environment variable)
- Server accessible at http://localhost:3000

### API Endpoints
- `GET /`: Welcome message with API information
- `GET /api/health`: Health check endpoint
- `GET /api/users`: Get all users
- `GET /api/users/:id`: Get user by ID
- `POST /api/users`: Create new user (requires name and email)
- `PUT /api/users/:id`: Update user by ID
- `DELETE /api/users/:id`: Delete user by ID

### Implementation Details
- **In-memory storage**: Users are stored in memory (resets on server restart)
- **Request logging**: All requests are logged with timestamp and IP
- **Error handling**: Global error handling middleware with structured responses
- **Validation**: Basic validation for required fields (name, email)
- **Response format**: Consistent JSON responses with success/error status

### Development Notes
- User model uses singleton pattern to maintain state across requests
- All responses include `success` boolean flag
- Error responses include appropriate HTTP status codes
- Tests reset user data before each test case
- Server includes helpful startup information with endpoint URLs
