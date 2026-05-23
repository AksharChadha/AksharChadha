// Student Name: Akshar Chadha
// Student ID: 1233932702 
// Date: 05/23/2026

const loggerMiddleware = (req, res, next) => {
    const currentTime = new Date().toISOString();

    console.log(`[${currentTime}] ${req.method} request to ${req.url}`);

    next();
};

module.exports = loggerMiddleware;