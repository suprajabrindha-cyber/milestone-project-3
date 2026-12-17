
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// 1. USER SCHEMA
const userSchema = new mongoose.Schema({
    name: String,
    id: Number,
    dept: String
});

const User = mongoose.model("User", userSchema, "user");

// 2. TASK SCHEMA

const taskSchema = new mongoose.Schema({
    title: String,
    description: String,
    priority: String,
    status: String,
    dueDate: String
}, {
    timestamps: true
});


const Task = mongoose.model("Task", taskSchema, "tasks");

// 3. HOME ROUTE
app.get("/", (req, res) => {
    res.send("Task Manager app is running successfully!");
});

// 4. ADD USER
app.post("/user", async (req, res) => {
    try {
        const user = new User(req.body);
        const result = await user.save();
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 5. FETCH ALL USERS
app.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 6. FETCH USER BY ID
app.get("/users/:id", async (req, res) => {
    try {
        const user = await User.findOne({
            id: Number(req.params.id)
        });

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 7. DELETE USER
app.delete("/users/:id", async (req, res) => {
    try {
        const user = await User.findOneAndDelete({
            id: Number(req.params.id)
        });

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 8. ADD TASK
app.post("/tasks", async (req, res) => {
    try {
        const task = new Task(req.body);
        const result = await task.save();

        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 9. FETCH ALL TASKS
app.get("/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 10. FETCH TASK BY ID
app.get("/tasks/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ error: "Invalid task ID" });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 11. UPDATE TASK
app.put("/tasks/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ error: "Invalid task ID" });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 12. DELETE TASK
app.delete("/tasks/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ error: "Invalid task ID" });
        }

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        res.json({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 13. CONNECT MONGODB AND START SERVER
async function startServer() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing in .env file");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Atlas connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup error:", error.message);
    }
}

startServer();
