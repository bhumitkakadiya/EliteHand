const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("No MONGO_URI specified in env");
        }
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected to Atlas successfully");
    } catch (error) {
        console.error("MongoDB Atlas connection failed:", error.message);
        console.log("Attempting fallback to local MongoDB (mongodb://127.0.0.1:27017/elitehand)...");
        try {
            await mongoose.connect("mongodb://127.0.0.1:27017/elitehand");
            console.log("Connected to local MongoDB successfully");
        } catch (localError) {
            console.error("Local MongoDB connection also failed:", localError.message);
            console.warn("WARNING: Running server in offline demo mode. Database features may fail.");
        }
    }
};

module.exports = connectDB;