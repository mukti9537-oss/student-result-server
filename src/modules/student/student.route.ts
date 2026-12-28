import { Router } from "express";
import { StudentController } from "./student.controller";
import auth from "../../middlewares/auth";

const router = Router();

router.post("/", auth("ADMIN"), StudentController.createStudent);
router.get("/", auth(), StudentController.getAllStudents);
router.patch("/:id", auth("ADMIN"), StudentController.updateStudent);
router.delete("/:id", auth("ADMIN"), StudentController.deleteStudent);

export const StudentRoutes = router;