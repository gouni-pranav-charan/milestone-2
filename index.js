// index.js
// Main entry point runs all CRUD operations in sequence

const mongoose = require("mongoose");
const { connectDB, disconnectDB } = require("./config/db");
const { insertOne, insertOneWithCreate, insertMany } = require("./operations/insert");
const { fetchAll, fetchWithFilter, fetchById, fetchOne, fetchWithSelect,
        fetchWithSortAndPaginate, fetchWithComparison, countDocuments } = require("./operations/fetch");
const { updateById, updateFieldsWithSet, updateWithSave, updateOne,
        updateMany, upsertUser, incrementAge } = require("./operations/update");
const { deleteById, deleteOne, deleteMany, findOneAndDelete, softDelete } = require("./operations/delete");

const clearDatabase = async () => {
  const collections = await mongoose.connection.db.listCollections().toArray();
  for (const col of collections) {
    await mongoose.connection.db.dropCollection(col.name);
  }
  console.log("Old data cleared. Fresh start.");
};

const run = async () => {
  await connectDB();

  await clearDatabase();

  try {

    console.log("----------------------------------");
    console.log("         INSERT OPERATIONS        ");
    console.log("----------------------------------");
    const alice = await insertOne();
    await insertOneWithCreate();
    await insertMany();

    console.log("----------------------------------");
    console.log("         FETCH OPERATIONS         ");
    console.log("----------------------------------");
    await fetchAll();
    await fetchWithFilter();
    await fetchById(alice._id);
    await fetchOne();
    await fetchWithSelect();
    await fetchWithSortAndPaginate();
    await fetchWithComparison();
    await countDocuments();

    console.log("----------------------------------");
    console.log("         UPDATE OPERATIONS        ");
    console.log("----------------------------------");
    await updateById(alice._id);
    await updateFieldsWithSet(alice._id);
    await updateWithSave(alice._id);
    await updateOne();
    await updateMany();
    await upsertUser();
    await incrementAge(alice._id);

    console.log("----------------------------------");
    console.log("         DELETE OPERATIONS        ");
    console.log("----------------------------------");
    await softDelete(alice._id);
    await deleteOne();
    await deleteMany();
    await findOneAndDelete();
    await deleteById(alice._id);

    console.log("----------------------------------");
    console.log("         REMAINING DOCUMENTS      ");
    console.log("----------------------------------");
    await fetchAll();

  } catch (err) {
    console.error("Error during CRUD operations: " + err.message);
  } finally {
    await disconnectDB();
  }
};

run();
