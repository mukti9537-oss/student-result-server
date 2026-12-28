import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import env from "./config/env";
import router from "./routes";
import ApiError from "./utils/ApiError";

const app = express();

app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "Student Result Management System server is running",
  });
});

app.use("/api/v1", router);

app.use((req: Request, res: Response) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  const statusCode = error instanceof ApiError ? error.statusCode : 500;
  res.status(statusCode).json({
    success: false,
    message: error.message || "Something went wrong",
  });
});

export default app;