import { NextFunction, Request, Response } from "express";
import { AuthService } from "./auth.service";

const syncUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AuthService.syncUser(req.body);
    res.status(200).json({
      success: true,
      message: "User synced successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AuthService.getMe(req.user?.email as string);
    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getDashboardStats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await AuthService.getDashboardStats();
    res.status(200).json({
      success: true,
      message: "Dashboard stats fetched successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const AuthController = {
  syncUser,
  getMe,
  getDashboardStats,
};
