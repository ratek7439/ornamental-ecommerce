require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const products = require("./data/products.json");

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected for seeding");

    await Product.deleteMany(); // clean old data
    await Product.insertMany(products);

    console.log("Products seeded successfully");
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
