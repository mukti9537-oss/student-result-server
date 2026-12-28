import { Schema, model } from "mongoose";

const studentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    probidhanCode: { type: String, required: true, trim: true },
    boardRoll: { type: String, required: true, trim: true },
    classId: {
      type: Schema.Types.ObjectId,
      ref: "StudentClass",
      required: true,
    },
  },
  { timestamps: true }
);

studentSchema.index({ probidhanCode: 1, boardRoll: 1 }, { unique: true });

const Student = model("Student", studentSchema);

export default Student;