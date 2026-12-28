import Student from "./student.model";
import StudentClass from "../class/class.model";
import ApiError from "../../utils/ApiError";

const createStudent = async (payload: {
  name: string;
  probidhanCode: string;
  boardRoll: string;
  classId: string;
}) => {
  const classExists = await StudentClass.findById(payload.classId);
  if (!classExists) {
    throw ApiError.notFound("Class not found");
  }

  const existing = await Student.findOne({
    probidhanCode: payload.probidhanCode,
    boardRoll: payload.boardRoll,
  });
  if (existing) {
    throw ApiError.conflict(
      "Student with this probidhan code and board roll already exists"
    );
  }

  return Student.create(payload);
};

const getAllStudents = async () => {
  return Student.find()
    .populate("classId", "name section session")
    .sort({ createdAt: -1 });
};

const updateStudent = async (
  id: string,
  payload: {
    name?: string;
    probidhanCode?: string;
    boardRoll?: string;
    classId?: string;
  }
) => {
  const updated = await Student.findByIdAndUpdate(id, payload, {
    new: true,
  }).populate("classId", "name section session");
  if (!updated) {
    throw ApiError.notFound("Student not found");
  }
  return updated;
};

const deleteStudent = async (id: string) => {
  const deleted = await Student.findByIdAndDelete(id);
  if (!deleted) {
    throw ApiError.notFound("Student not found");
  }
  return deleted;
};

export const StudentService = {
  createStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
};