// operations/fetch.js
// All ways to FETCH documents from MongoDB using Mongoose

const User = require("../models/User");

// Fetch ALL documents
const fetchAll = async () => {
  console.log("FETCH: Getting all users");

  const users = await User.find();
  console.log("Found " + users.length + " user(s)");
  users.forEach(function (u) {
    console.log("   " + u.getSummary());
  });
  return users;
};

// Fetch with a filter condition
const fetchWithFilter = async () => {
  console.log("FETCH: Getting users with role user");

  const users = await User.find({ role: "user" });
  console.log("Found " + users.length + " user(s) with role user");
  users.forEach(function (u) {
    console.log("   " + u.getSummary());
  });
  return users;
};

// Fetch a single document by ID
const fetchById = async (id) => {
  console.log("FETCH: Getting user by ID " + id);

  const user = await User.findById(id);
  if (!user) {
    console.log("User not found");
    return null;
  }
  console.log("Found: " + user.getSummary());
  return user;
};

// Fetch one matching document
const fetchOne = async () => {
  console.log("FETCH: Getting first admin user");

  const user = await User.findOne({ role: "admin" });
  if (!user) {
    console.log("No admin user found");
    return null;
  }
  console.log("Found: " + user.getSummary());
  return user;
};

// Fetch with select (specific fields only)
const fetchWithSelect = async () => {
  console.log("FETCH: Getting only name and email fields");

  const users = await User.find().select("name email -_id");
  console.log("Users name and email only:");
  users.forEach(function (u) {
    console.log("   " + u);
  });
  return users;
};

// Fetch with sort limit and skip for pagination
const fetchWithSortAndPaginate = async () => {
  console.log("FETCH: Getting page 1 with 2 users sorted by name");

  const page = 1;
  const limit = 2;
  const skip = (page - 1) * limit;

  const users = await User.find()
    .sort({ name: 1 })
    .skip(skip)
    .limit(limit);

  console.log("Page " + page + " results:");
  users.forEach(function (u) {
    console.log("   " + u.getSummary());
  });
  return users;
};

// Fetch using comparison operators
const fetchWithComparison = async () => {
  console.log("FETCH: Getting users aged between 25 and 40");

  const users = await User.find({
    age: { $gte: 25, $lte: 40 },
  });

  console.log("Found " + users.length + " user(s) aged 25 to 40");
  users.forEach(function (u) {
    console.log("   " + u.name + " Age: " + u.age);
  });
  return users;
};

// Count documents
const countDocuments = async () => {
  console.log("FETCH: Counting active users");

  const count = await User.countDocuments({ isActive: true });
  console.log("Active users count: " + count);
  return count;
};

// Use static method defined in the model
const fetchActiveUsers = async () => {
  console.log("FETCH: Using model static method findActiveUsers()");

  const users = await User.findActiveUsers();
  console.log(users.length + " active user(s)");
  return users;
};

module.exports = {
  fetchAll,
  fetchWithFilter,
  fetchById,
  fetchOne,
  fetchWithSelect,
  fetchWithSortAndPaginate,
  fetchWithComparison,
  countDocuments,
  fetchActiveUsers,
};
