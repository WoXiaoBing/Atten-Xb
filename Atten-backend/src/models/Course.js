import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  courseCode: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true,   // AUTO converts "cs101" → "CS101"
  },
  courseName: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: "",
  },
  adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // only admins can create courses
  },
}, { timestamps: true });

const Course = mongoose.model("Course", courseSchema);
export default Course;
