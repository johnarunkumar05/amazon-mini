const errorHandler = (err, req, res, next) => {
    console.error(err);

    res.status(err.status || 500).json({ //if error has status code use it, else 500
        message: err.message || "Internal Server Error"
    });
};

module.exports = errorHandler;