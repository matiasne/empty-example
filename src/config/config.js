require('dotenv').config();

const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,
  appName: process.env.APP_NAME || 'Projecto Vacio',
  appUrl: process.env.APP_URL || 'http://localhost:3000',
};

module.exports = config;
