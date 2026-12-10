import express from "express";

import authMiddleware from "../Middlewars/authMiddleware.js";
import authorizeRoles from "../Middlewars/roleMiddleware.js";

const router = express.Router();

// PROFILE
router.get("/profile", authMiddleware, (req, res) => {
    res.json({
        message: "Profile fetched successfully",
        user: req.user
    });
});

// USER ONLY
router.get(
    "/user",
    authMiddleware,
    authorizeRoles("user"),
    (req, res) => {
        res.json({
            message: "Welcome User",
            role: req.user.role
        });
    }
);

// MEMBER ONLY
router.get(
    "/member",
    authMiddleware,
    authorizeRoles("member"),
    (req, res) => {
        res.json({
            message: "Welcome Member",
            role: req.user.role
        });
    }
);

// ADMIN ONLY
router.get(
    "/admin",
    authMiddleware,
    authorizeRoles("admin"),
    (req, res) => {
        res.json({
            message: "Welcome Admin",
            role: req.user.role
        });
    }
);

export default router;