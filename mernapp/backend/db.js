const mongoose = require("mongoose");

const mongoURI =
  "mongodb+srv://vermamulukraj14_db_user:Rajverma%409517@gofood.tb2uhoo.mongodb.net/Gofood?retryWrites=true&w=majority";

const connectToMongo = async () => {
  try {
    if (mongoose.connection.readyState === 1) return;

    await mongoose.connect(mongoURI);
    console.log("MongoDB connected");

    const db = mongoose.connection.db;

    global.foodData = await db
      .collection("food_items")
      .find({})
      .toArray();

    global.foodCategory = await db
      .collection("foodCategory")
      .find({})
      .toArray();

    console.log("Food items:", global.foodData.length);
    console.log("Food categories:", global.foodCategory.length);
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
};

module.exports = connectToMongo;