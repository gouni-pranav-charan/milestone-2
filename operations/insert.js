// operations/insert.js
// All ways to INSERT documents in MongoDB using Mongoose

const User = require("../models/User");

// Insert a single document using save()
const insertOne = async () => {
  console.log("INSERT: Creating a single user with save()");

  const user = new User({
    name: "Pranav Charan",
    email: "pranav@gmail.com",
    age: 28,
    role: "admin",
    tags: ["developer", "nodejs"],
  });

  const saved = await user.save();
  console.log("Inserted: " + saved.getSummary());
  return saved;
};

// Insert a single document using create()
const insertOneWithCreate = async () => {
  console.log("INSERT: Creating a user with User.create()");

  const user = await User.create({
    name: "Vineeth Kumar",
    email: "vineeth@gmail.com",
    age: 28,
    role: "user",
    tags: ["designer"],
  });

  console.log("Inserted: " + user.getSummary());
  return user;
};

// Insert multiple documents at once
const insertMany = async () => {
  console.log("INSERT: Inserting multiple users with insertMany()");

  const users = await User.insertMany([
    { name: "Balreddy", email: "balu@gmail.com", age: 22, role: "user" },
    { name: "Vijay Kumar", email: "vijay@gmail.com", age: 25,role: "moderator" },
    { name: "Suresh Reddy", email: "suresh@gmail.com", age: 30, role: "user" }
  ]);

  console.log("Inserted " + users.length + " users");
  users.forEach(function (u) {
    console.log("   " + u.getSummary());
  });
  return users;
};

module.exports = { insertOne, insertOneWithCreate, insertMany };
