//standardized response function

const {
  createUserService,
  getUserByIDService,
  updateUserService,
  deleteUserService,
  getALlUserService,
} = require("../models/userModel");

const handleResonse = (res, status, message, data = []) => {
  res.status(status).json({
    status,
    message,
    data,
  });
};

const createUser = async (req, res, next) => {
  const { name, email } = req.body;
  try {
    const newUser = await createUserService(name, email);
    handleResonse(res, 201, "User created successfully", newUser);
  } catch (err) {
    console.log(`create user error is ${err.message}`);
    next(err);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const newUser = await getALlUserService();
    handleResonse(res, 200, "User fetched successfully", newUser);
  } catch (err) {
    console.log(`get all user error is ${err.message}`);
    next(err);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await getUserByIDService(req.params.id);
    if (!user) {
      return handleResonse(res, 404, "User not found");
    }
    handleResonse(res, 201, "User fetched successfully", user);
  } catch (err) {
    console.log(`get userbyid error is ${err.message}`);
    next(err);
  }
};

const updateUser = async (req, res, next) => {
  const { name, email } = req.body;
  try {
    const updatedUser = await updateUserService(name, email, req.params.id);
    if (!updatedUser) {
      return handleResonse(res, 404, "User not found");
    }
    handleResonse(res, 200, "User updated successfully", updatedUser);
  } catch (err) {
    console.log(`update user error is ${err.message}`);
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const deletedUser = await deleteUserService(req.params.id);
    if (!deletedUser) {
      return handleResonse(res, 404, "User not found");
    }
    handleResonse(res, 200, "User deleted successfully", deletedUser);
  } catch (err) {
    console.log(`delete user error is ${err.message}`);
    next(err);
  }
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
