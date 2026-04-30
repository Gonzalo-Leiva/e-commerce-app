const errorHandler = (err, req, res, next) => {

    if (err.message === 'Name, email and password are required') {
        return res.status(400).json({ message: err.message });
    }


    if(err.message === 'Error creating user') {
        return res.status(500).json({ message: err.message });
    }

return res.status(500).json({ message: 'Internal Server Error', error: err.message });

}

module.exports = { errorHandler };