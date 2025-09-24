import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

// Create an Express app
const app = express();

// Load environment variables from .env file

// Middleware to parse JSON bodies**
app.use(express.json());

// Set the port from environment variables or default to 7000
const PORT = process.env.PORT || 3000;

// Get the MongoDB connection URL from environment variables
const MONGOURL = process.env.MONGO_URI;

// Connect to MongoDB and start the server
mongoose.connect(MONGOURL).then(() => {
    console.log("Database connected successfully.");
    app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
    });
});

// Define user schema
const userSchema = new mongoose.Schema({
    name: String,
    age: Number,
});

// Create a Mongoose model called "UserModel" based on the userSchema
const UserModel = mongoose.model("mongconnect", userSchema, "mongconnect");

//Route to get the users -
app.get("/getUsers", async (req, res) => {
  // Await fetching all user data from the database using the UserModel
    const userData = await UserModel.find();
  // Send the user data as a JSON response
    res.json(userData);
});


// Route to add a new user
app.post("/addUser", async (req, res) => {
    try {
        const user = new UserModel(req.body); // create a new user with request body
        await user.save(); // save to MongoDB
        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});