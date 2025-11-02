import express from "express";
import { registerController, loginController, testController } from "../controllers/authController.js";
import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerController);
router.post("/login", loginController);

// Protected route
router.get("/test", requireSignIn, isAdmin, testController);

export default router;
