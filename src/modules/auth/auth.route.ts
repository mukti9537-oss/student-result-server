import { Router } from "express";
import { AuthController } from "./auth.controller";
import auth from "../../middlewares/auth";

const router = Router();

router.post("/sync", auth(), AuthController.syncUser);
router.get("/me", auth(), AuthController.getMe);
router.get("/stats", auth("ADMIN"), AuthController.getDashboardStats);

export const AuthRoutes = router;
