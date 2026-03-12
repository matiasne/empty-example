const path = require('path');

const getHome = (req, res) => {
  res.sendFile(path.join(__dirname, '../views', 'index.html'));
};

const getAbout = (req, res) => {
  res.sendFile(path.join(__dirname, '../views', 'about.html'));
};

module.exports = {
  getHome,
  getAbout,
};
