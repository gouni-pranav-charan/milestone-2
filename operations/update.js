// operations/update.js
// All ways to UPDATE documents in MongoDB using Mongoose

const User = require("../models/User");

// Update by ID and return updated document
const updateById = async (id) => {
  console.log("UPDATE: Updating user " + id + " changing role to moderator");

  const updated = await User.findByIdAndUpdate(
    id,
    { role: "moderator" },
    { new: true, runValidators: true }
  );

  if (!updated) {
    console.log("User not found");
    return null;
  }
  console.log("Updated: " + updated.getSummary());
  return updated;
};

// Update specific fields using $set
const updateFieldsWithSet = async (id) => {
  console.log("UPDATE: Using set to update age and tags for " + id);

  const updated = await User.findByIdAndUpdate(
    id,
    {
      $set: { age: 99, tags: ["veteran", "updated"] },
    },
    { new: true }
  );

  if (!updated) return null;
  console.log("Updated user age and tags: " + updated.name + " Age: " + updated.age + " Tags: " + updated.tags);
  return updated;
};

// Update using instance method with save
const updateWithSave = async (id) => {
  console.log("UPDATE: Fetching user then updating with save()");

  const user = await User.findById(id);
  if (!user) {
    console.log("User not found");
    return null;
  }

  user.name = user.name + " Updated";
  user.isActive = true;

  const saved = await user.save();
  console.log("Saved: " + saved.getSummary());
  return saved;
};

// Update first matching document
const updateOne = async () => {
  console.log("UPDATE: Activating first inactive user");

  const result = await User.updateOne(
    { isActive: false },
    { $set: { isActive: true } }
  );

  console.log("Matched: " + result.matchedCount + " Modified: " + result.modifiedCount);
  return result;
};

// Update ALL matching documents
const updateMany = async () => {
  console.log("UPDATE: Adding tag member to all users with role user");

  const result = await User.updateMany(
    { role: "user" },
    { $addToSet: { tags: "member" } }
  );

  console.log("Matched: " + result.matchedCount + " Modified: " + result.modifiedCount);
  return result;
};

// Upsert Update if exists Insert if not
const upsertUser = async () => {
  console.log("UPDATE: Upserting user with email newuser@example.com");

  const result = await User.findOneAndUpdate(
    { email: "newuser@example.com" },
    {
      $set: {
        name: "New User",
        age: 25,
        role: "user",
        isActive: true,
      },
    },
    { new: true, upsert: true, runValidators: true }
  );

  console.log("Upserted: " + result.getSummary());
  return result;
};

// Increment a numeric field
const incrementAge = async (id) => {
  console.log("UPDATE: Incrementing age by 1 for user " + id);

  const updated = await User.findByIdAndUpdate(
    id,
    { $inc: { age: 1 } },
    { new: true }
  );

  if (!updated) return null;
  console.log("New age: " + updated.age);
  return updated;
};

module.exports = {
  updateById,
  updateFieldsWithSet,
  updateWithSave,
  updateOne,
  updateMany,
  upsertUser,
  incrementAge,
};
