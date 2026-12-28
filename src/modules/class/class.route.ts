import { Router } from "express";
import { ClassController } from "./class.controller";
import auth from "../../middlewares/auth";

const router = Router();

router.post("/", auth("ADMIN"), ClassController.createClass);
router.get("/", auth(), ClassController.getAllClasses);
router.patch("/:id", auth("ADMIN"), ClassController.updateClass);
router.delete("/:id", auth("ADMIN"), ClassController.deleteClass);

export const ClassRoutes = router;