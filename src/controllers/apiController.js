const getStatus = (req, res) => {
  res.json({
    status: 'success',
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
};

const getInfo = (req, res) => {
  res.json({
    name: process.env.APP_NAME || 'Projecto Vacio',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
  });
};

module.exports = {
  getStatus,
  getInfo,
};
