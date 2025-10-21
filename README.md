# CRUD Project

A simple CRUD (Create, Read, Update, Delete) API built with Node.js and Express.js.

## Features

- RESTful API endpoints
- Express.js framework
- Modular architecture with separate controllers, models, and routes
- Built-in middleware support
- Testing setup with Jest

## Project Structure

```
crud-project/
├── src/
│   └── app.js          # Main application entry point
├── models/             # Data models
├── controllers/        # Route controllers
├── routes/             # API routes
├── middleware/         # Custom middleware
├── config/             # Configuration files
├── tests/              # Test files
├── docs/               # Documentation
├── package.json        # Dependencies and scripts
└── README.md          # This file
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

#### Development mode
```bash
npm run dev
```

#### Production mode
```bash
npm start
```

The server will start on http://localhost:3000

### Testing

```bash
npm test
```

## API Endpoints

- `GET /` - Welcome message

## Contributing

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.