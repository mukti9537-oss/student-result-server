import StudentClass from "./class.model";
import ApiError from "../../utils/ApiError";

const createClass = async (payload: {
  name: string;
  section?: string;
  session?: string;
}) => {
  const existing = await StudentClass.findOne({
    name: payload.name,
    section: payload.section || "",
  });
  if (existing) {
    throw ApiError.conflict("This class already exists");
  }
  return StudentClass.create(payload);
};

const getAllClasses = async () => {
  return StudentClass.find().sort({ createdAt: -1 });
};

const updateClass = async (
  id: string,
  payload: { name?: string; section?: string; session?: string }
) => {
  const updated = await StudentClass.findByIdAndUpdate(id, payload, {
    new: true,
  });
  if (!updated) {
    throw ApiError.notFound("Class not found");
  }
  return updated;
};

const deleteClass = async (id: string) => {
  const deleted = await StudentClass.findByIdAndDelete(id);
  if (!deleted) {
    throw ApiError.notFound("Class not found");
  }
  return deleted;
};

export const ClassService = {
  createClass,
  getAllClasses,
  updateClass,
  deleteClass,
};