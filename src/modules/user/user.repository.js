const prisma = require('../../database/db');

// User repository functions
const createUser = async (userData) => {

  try{
  return await prisma.user.create({ data: userData });
} catch (error) {
  throw new Error('Error creating user');
}
};


module.exports = { createUser };    