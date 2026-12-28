import Result from "./result.model";
import Student from "../student/student.model";
import ApiError from "../../utils/ApiError";

type SubjectInput = {
    subjectCode: string;
    subjectName: string;
    grade: string;
};

const getGradePoint = (grade: string) => {
    switch (grade) {
        case "A+": return 4.0;
        case "A": return 3.75;
        case "A-": return 3.50;
        case "B+": return 3.25;
        case "B": return 3.0;
        case "B-": return 2.75;
        case "C+": return 2.50;
        case "C": return 2.25;
        case "D": return 2.0;
        case "F": return 0;
        default: return 0;
    }
};

const prepareResult = (subjects: SubjectInput[]) => {
    const preparedSubjects = subjects.map((subject) => ({
        subjectCode: subject.subjectCode,
        subjectName: subject.subjectName,
        grade: subject.grade,
        gradePoint: getGradePoint(subject.grade),
    }));

    const hasReferred = preparedSubjects.some((s) => s.grade === "F");
    const totalPoint = preparedSubjects.reduce(
        (sum, s) => sum + s.gradePoint,
        0
    );
    const gpa = hasReferred
        ? 0
        : Number((totalPoint / preparedSubjects.length).toFixed(2));

    return {
        subjects: preparedSubjects,
        gpa,
        status: hasReferred ? ("REFERRED" as const) : ("PASSED" as const),
    };
};

const createResult = async (payload: {
    studentId: string;
    examName?: string;
    subjects: SubjectInput[];
}) => {
    const student = await Student.findById(payload.studentId);
    if (!student) {
        throw ApiError.notFound("Student not found");
    }
    if (!payload.subjects?.length) {
        throw ApiError.badRequest("At least one subject is required");
    }

    const prepared = prepareResult(payload.subjects);
    return Result.create({
        studentId: payload.studentId,
        examName: payload.examName,
        ...prepared,
    });
};

const getAllResults = async () => {
    return Result.find()
        .populate({
            path: "studentId",
            select: "name probidhanCode boardRoll classId",
            populate: { path: "classId", select: "name section session" },
        })
        .sort({ createdAt: -1 });
};

const updateResult = async (
    id: string,
    payload: { examName?: string; subjects?: SubjectInput[] }
) => {
    const updateData: any = { examName: payload.examName };
    if (payload.subjects?.length) {
        Object.assign(updateData, prepareResult(payload.subjects));
    }

    const updated = await Result.findByIdAndUpdate(id, updateData, {
        new: true,
    });
    if (!updated) {
        throw ApiError.notFound("Result not found");
    }
    return updated;
};

const deleteResult = async (id: string) => {
    const deleted = await Result.findByIdAndDelete(id);
    if (!deleted) {
        throw ApiError.notFound("Result not found");
    }
    return deleted;
};

const checkResult = async (probidhanCode: string, boardRoll: string) => {
    const student = await Student.findOne({ probidhanCode, boardRoll }).populate(
        "classId",
        "name section session"
    );
    if (!student) {
        throw ApiError.notFound(
            "No student found with this probidhan code and board roll"
        );
    }

    const result = await Result.findOne({ studentId: student._id }).sort({
        createdAt: -1,
    });
    if (!result) {
        throw ApiError.notFound("Result not published yet for this student");
    }

    const referredSubjects = result.subjects
        .filter((s) => s.grade === "F")
        .map((s) => ({
            subjectCode: s.subjectCode,
            subjectName: s.subjectName,
        }));

    return { student, result, referredSubjects };
};

export const ResultService = {
    createResult,
    getAllResults,
    updateResult,
    deleteResult,
    checkResult,
};