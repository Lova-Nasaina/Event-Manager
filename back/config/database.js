const mongoose = require("mongoose");

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("database connected")
    }catch(err){
        console.error("Erres server "+ err.message);
    }
}

module.exports = connectDB;