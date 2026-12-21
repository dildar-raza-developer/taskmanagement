
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const User = require("./models/User");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// MongoDB Connection
connectDB();

// CREATE USER
app.post("/users", async (req, res) => {
    try {
        const { name, email, age } = req.body;

        const user = await User.create({
            name,
            email,
            age
        });

        res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// GET ALL USERS
app.get("/users", async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET SINGLE USER
app.get("/users/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(user);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// UPDATE USER
app.put("/users/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User updated successfully",
            user
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE USER
app.delete("/users/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// SERVER PORT
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
