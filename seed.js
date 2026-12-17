
require("dotenv").config();
const mongoose = require("mongoose");

async function insertData() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");

        // USER COLLECTION
        const users = [
            {
                name: "Sujitha",
                id: 101,
                dept: "IT"
            },
            {
                name: "Priya",
                id: 102,
                dept: "CSE"
            },
            {
                name: "Ram",
                id: 103,
                dept: "ECE"
            }
        ];

        await mongoose.connection.db
            .collection("user")
            .insertMany(users);

        console.log("User data inserted successfully!");

        // TASK COLLECTION
        const tasks = [
            {
                title: "Student Management System",
                description: "Develop CRUD operations using Node.js and MongoDB",
                priority: "Medium",
                status: "In Progress",
                dueDate: "2026-12-15"
            },
            {
                title: "E-Commerce Application",
                description: "Develop product and customer management features using React and Node.js",
                priority: "High",
                status: "Pending",
                dueDate: "2026-12-18"
            }
        ];

        await mongoose.connection.db
            .collection("tasks")
            .insertMany(tasks);

        console.log("Task data inserted successfully!");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

insertData();
