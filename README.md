# Projecto Vacio

A minimal, production-ready Express.js web application with HTML, CSS, and JavaScript.

## Features

- ⚡ Express.js server with middleware setup
- 🎨 Static file serving for HTML, CSS, and JavaScript
- 🔒 Security headers with Helmet
- 📦 Compression middleware
- 🌐 CORS enabled
- 📝 Request logging with Morgan
- 🔥 Hot reload with Nodemon (development)
- ✨ ESLint and Prettier configured
- 🌍 Environment variable support

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Copy the example environment file and configure as needed:

```bash
cp .env.example .env
```

### 3. Run the Application

**Development mode (with hot reload):**

```bash
npm run dev
```

**Production mode:**

```bash
npm start
```

The application will be available at `http://localhost:3000` (or your configured PORT).

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with hot reload
- `npm run lint` - Run ESLint to check code quality
- `npm run lint:fix` - Run ESLint and automatically fix issues
- `npm run format` - Format code with Prettier

## Project Structure

```
.
├── public/                 # Static files (HTML, CSS, JS, images)
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── index.html
├── src/                    # Server source code
│   ├── routes/
│   │   └── index.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── config/
│   │   └── config.js
│   └── server.js           # Application entry point
├── .env.example            # Example environment variables
├── .eslintrc.json          # ESLint configuration
├── .prettierrc             # Prettier configuration
├── .gitignore              # Git ignore file
├── package.json            # Project dependencies and scripts
└── README.md               # This file
```

## Configuration

The application can be configured using environment variables. See `.env.example` for available options.

## Best Practices

- Environment variables are used for configuration
- Security headers are set with Helmet
- GZIP compression is enabled
- Request logging is implemented
- Code quality is enforced with ESLint
- Code formatting is maintained with Prettier
- Proper error handling middleware is included

## License

MIT
