const notFound = (req, res, next) => {
    const error = new Error(
        `Route not found: ${req.originalUrl}`
    );

    error.status = 404;
    next(error); //moves to error handling pipeline
};

module.exports = notFound;