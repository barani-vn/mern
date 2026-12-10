
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

// Import Routes
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

mongoose.set("sanitizeFilter", true);

// Routes
app.use("/api/users", userRoutes);
app.use("/api/admins", adminRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err);

    if (err.code === 11000) {
        return res.status(409).json({
            message: "Email already exists"
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start Server
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log("MongoDB Atlas connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    }
};

startServer();
