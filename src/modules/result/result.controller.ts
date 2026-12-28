import { NextFunction, Request, Response } from "express";
import { ResultService } from "./result.service";

const createResult = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await ResultService.createResult(req.body);
    res.status(201).json({
      success: true,
      message: "Result created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllResults = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await ResultService.getAllResults();
    res.status(200).json({
      success: true,
      message: "Results fetched successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateResult = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await ResultService.updateResult(
      req.params.id as string,
      req.body
    );
    res.status(200).json({
      success: true,
      message: "Result updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteResult = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await ResultService.deleteResult(req.params.id as string);
    res.status(200).json({
      success: true,
      message: "Result deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

const checkResult = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { probidhanCode, boardRoll } = req.body;
    const result = await ResultService.checkResult(probidhanCode, boardRoll);
    res.status(200).json({
      success: true,
      message: "Result found successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const ResultController = {
  createResult,
  getAllResults,
  updateResult,
  deleteResult,
  checkResult,
};
