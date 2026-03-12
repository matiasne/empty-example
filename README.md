# Projecto Vacio

A minimal, production-ready Express.js web application with a clean architecture.

## Description

This is a lightweight Node.js web application built with Express.js, featuring a simple and clean structure that can be easily extended for various use cases.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Development**: Nodemon, ESLint, Prettier

## Project Structure

```
.
├── src/
│   ├── server.js           # Application entry point
│   ├── routes/             # Route definitions
│   ├── middleware/         # Custom middleware
│   ├── controllers/        # Request handlers
│   ├── public/             # Static assets
│   │   ├── css/           # Stylesheets
│   │   ├── js/            # Client-side JavaScript
│   │   └── images/        # Images and media
│   └── views/              # HTML templates
├── .env.example            # Environment variables template
├── .eslintrc.json          # ESLint configuration
├── .prettierrc.json        # Prettier configuration
├── .gitignore              # Git ignore rules
├── package.json            # Project dependencies
└── README.md               # This file
```

## Prerequisites

- Node.js >= 16.0.0
- npm >= 8.0.0

## Setup Instructions

1. **Clone or download this project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your configuration settings.

4. **Run the application**

   Development mode (with auto-reload):
   ```bash
   npm run dev
   ```

   Production mode:
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start development server with auto-reload
- `npm run lint` - Check code for linting errors
- `npm run lint:fix` - Fix linting errors automatically
- `npm run format` - Format code with Prettier

## Development

### Adding Routes

Create new route files in `src/routes/` and register them in `src/server.js`.

### Adding Static Assets

Place your CSS files in `src/public/css/`, JavaScript files in `src/public/js/`, and images in `src/public/images/`.

### Code Style

This project uses ESLint and Prettier for code quality and formatting. Run `npm run lint:fix` and `npm run format` before committing changes.

## License

MIT

## Contributing

Feel free to submit issues and enhancement requests!
