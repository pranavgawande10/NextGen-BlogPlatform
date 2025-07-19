const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
      console.log(`✅ MongoDb connected: ${mongoose.connection.name} ${mongoose.connection.host}`);
    })
    .catch((error) => {
      console.log(`❌ Connction failed. ${error.message}`);
      process.exit(1);
    });
};

module.exports = connectDB;
