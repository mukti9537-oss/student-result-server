import { Router } from "express";
import { ClassRoutes } from "../modules/class/class.route";
import { StudentRoutes } from "../modules/student/student.route";
import { ResultRoutes } from "../modules/result/result.route";
import { AuthRoutes } from "../modules/auth/auth.route";

const router = Router();

router.use("/classes", ClassRoutes);
router.use("/students", StudentRoutes);
router.use("/results", ResultRoutes);
router.use("/auth", AuthRoutes);

export default router;