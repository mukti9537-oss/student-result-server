import { Router } from "express";
import { ResultController } from "./result.controller";
import auth from "../../middlewares/auth";

const router = Router();

router.post("/check", auth(), ResultController.checkResult);
router.post("/", auth("ADMIN"), ResultController.createResult);
router.get("/", auth(), ResultController.getAllResults);
router.patch("/:id", auth("ADMIN"), ResultController.updateResult);
router.delete("/:id", auth("ADMIN"), ResultController.deleteResult);

export const ResultRoutes = router;
