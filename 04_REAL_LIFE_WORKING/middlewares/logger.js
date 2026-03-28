const fs = require("fs");
const path = require("path");

const logFile = path.join(__dirname, "../logs/requests.txt");

const logger = (req, res, next) => {
  const log = `${new Date().toISOString()} | ${req.method} | ${req.originalUrl}\n`;
  fs.appendFileSync(logFile, log, "utf8");
  next();
};

module.exports = logger;
