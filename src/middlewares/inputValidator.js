const Joi = require("joi");
//joi - object based schema validation

const userInput = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
});

const validateUserFunction = async (req, res, next) => {
  const { error } = userInput.validate(req.body);
  if (error) {
    return res.status(400).json({
      status: 400,
      message: error.details[0].message,
    });
  }
  next();
};

module.exports = validateUserFunction;
