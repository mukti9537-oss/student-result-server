import { NextFunction, Request, Response } from "express";
import { StudentService } from "./student.service";

const createStudent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await StudentService.createStudent(req.body);
    res.status(201).json({
      success: true,
      message: "Student added successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllStudents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await StudentService.getAllStudents();
    res.status(200).json({
      success: true,
      message: "Students fetched successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateStudent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await StudentService.updateStudent(
      req.params.id as string,
      req.body
    );
    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteStudent = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await StudentService.deleteStudent(req.params.id as string);
    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

export const StudentController = {
  createStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
};