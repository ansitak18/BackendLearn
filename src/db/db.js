const mongoose = require("mongoose");

async function connectDB() {

    await mongoose.connect("mongodb+srv://ani:wP1Q9pXQVFABJT2f@backendlearn.re8cycu.mongodb.net/leo")

    console.log("Connected to DB")


}

module.exports = connectDB