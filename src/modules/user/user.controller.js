


const {registerUser} = require('./user.services');


const register = async (req, res,next) => {

    try{    

        
    const result = await registerUser(req.body);
    res.status(201).json({ message: 'User registered successfully', data: result });
}catch (error) {
    next(error);
}
}



module.exports = { register };