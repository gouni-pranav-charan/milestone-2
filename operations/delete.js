// operations/delete.js
// All ways to DELETE documents from MongoDB using Mongoose

const User = require("../models/User");

// Delete a document by ID
const deleteById = async (id) => {
  console.log("DELETE: Deleting user by ID " + id);

  const deleted = await User.findByIdAndDelete(id);

  if (!deleted) {
    console.log("User not found nothing deleted");
    return null;
  }

  console.log("Deleted: " + deleted.getSummary());
  return deleted;
};

// Delete first document matching a condition
const deleteOne = async () => {
  console.log("DELETE: Deleting one inactive user");

  const result = await User.deleteOne({ isActive: false });

  console.log("Deleted count: " + result.deletedCount);
  return result;
};

// Delete ALL documents matching a condition
const deleteMany = async () => {
  console.log("DELETE: Deleting all users with role moderator");

  const result = await User.deleteMany({ role: "moderator" });

  console.log("Deleted count: " + result.deletedCount);
  return result;
};

// Find and delete returns the deleted document
const findOneAndDelete = async () => {
  console.log("DELETE: Finding and deleting upserted test user");

  const deleted = await User.findOneAndDelete({ email: "newuser@example.com" });

  if (!deleted) {
    console.log("No matching user found");
    return null;
  }

  console.log("Deleted: " + deleted.getSummary());
  return deleted;
};

// Soft delete Mark as inactive instead of removing
const softDelete = async (id) => {
  console.log("DELETE: Soft deleting user " + id + " marking inactive");

  const user = await User.findByIdAndUpdate(
    id,
    { $set: { isActive: false } },
    { new: true }
  );

  if (!user) {
    console.log("User not found");
    return null;
  }

  console.log("Soft deleted isActive set to false: " + user.getSummary());
  return user;
};

module.exports = {
  deleteById,
  deleteOne,
  deleteMany,
  findOneAndDelete,
  softDelete,
};
