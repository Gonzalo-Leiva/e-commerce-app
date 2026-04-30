
const bcrypt = require('bcrypt');
const { createUser } = require('./user.repository');


const registerUser = async (data) => {


    const { name, email, password } = data;

    if (!name || !email || !password) {
        throw new Error('Name, email and password are required');
    }


    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await createUser( {
        name,
        email,
        password: hashedPassword
    })


    return {

        id: user.id,
        email: user.email
    }
    
}



module.exports = { registerUser };