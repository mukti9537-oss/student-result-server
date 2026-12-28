import UserProfile from "./user.model";
import StudentClass from "../class/class.model";
import Student from "../student/student.model";
import Result from "../result/result.model";
import ApiError from "../../utils/ApiError";

const syncUser = async (payload: { name: string; email: string }) => {
  const existing = await UserProfile.findOne({ email: payload.email });
  if (existing) {
    return existing;
  }
  return UserProfile.create(payload);
};

const getMe = async (email: string) => {
  const user = await UserProfile.findOne({ email });
  if (!user) {
    throw ApiError.notFound("User not found");
  }
  return user;
};

const getDashboardStats = async () => {
  const [totalClasses, totalStudents, totalResults, passed, referred] =
    await Promise.all([
      StudentClass.countDocuments(),
      Student.countDocuments(),
      Result.countDocuments(),
      Result.countDocuments({ status: "PASSED" }),
      Result.countDocuments({ status: "REFERRED" }),
    ]);

  return { totalClasses, totalStudents, totalResults, passed, referred };
};

export const AuthService = {
  syncUser,
  getMe,
  getDashboardStats,
};
