import { Schema, model } from "mongoose";

const subjectSchema = new Schema(
  {
    subjectCode: { type: String, required: true, trim: true },
    subjectName: { type: String, required: true, trim: true },
    grade: { type: String, required: true, trim: true },
    gradePoint: { type: Number, required: true },
  },
  { _id: false }
);

const resultSchema = new Schema(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    examName: { type: String, trim: true, default: "Final Exam" },
    subjects: { type: [subjectSchema], required: true },
    gpa: { type: Number, required: true },
    status: {
      type: String,
      enum: ["PASSED", "REFERRED"],
      required: true,
    },
  },
  { timestamps: true }
);

const Result = model("Result", resultSchema);

export default Result;