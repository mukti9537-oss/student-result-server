import { Schema, model } from "mongoose";

const classSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    section: { type: String, trim: true, default: "" },
    session: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

const StudentClass = model("StudentClass", classSchema);

export default StudentClass;