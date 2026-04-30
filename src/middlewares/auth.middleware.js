const req = require("express/lib/request");
const { ZodError } = require("zod");

const validate = (schema) => (req, res, next) => {
  try {
    const validatedData = schema.parse(req.body);

    req.body = validatedData;
     

    next();
  }catch (error) {
    if (error instanceof  ZodError){
        return res.status(400).json({
            error: error.issues.map((err) => ({
                field: err.path.join('.'),
                message: err.message
            }))
        })
    }
    
    
    next(error);
  }}

  module.exports = {
    validate,
  };
