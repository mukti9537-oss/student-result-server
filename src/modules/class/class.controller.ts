import { NextFunction, Request, Response } from "express";
import { ClassService } from "./class.service";

const createClass = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await ClassService.createClass(req.body);
    res.status(201).json({
      success: true,
      message: "Class created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllClasses = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await ClassService.getAllClasses();
    res.status(200).json({
      success: true,
      message: "Classes fetched successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateClass = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await ClassService.updateClass(
      req.params.id as string,
      req.body
    );
    res.status(200).json({
      success: true,
      message: "Class updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteClass = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await ClassService.deleteClass(req.params.id as string);
    res.status(200).json({
      success: true,
      message: "Class deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

export const ClassController = {
  createClass,
  getAllClasses,
  updateClass,
  deleteClass,
};