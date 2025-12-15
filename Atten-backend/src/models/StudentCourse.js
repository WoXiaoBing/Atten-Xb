// models/StudentCourse.js
import mongoose from "mongoose";

const studentCourseSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    courseCode: {
      type: String,
      required: true,
    },
    joinedDate: {
      type: Date,
      default: Date.now,
    },
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true }, 
    toObject: { virtuals: true }
  }
);

// Prevent duplicate enrollment
studentCourseSchema.index({ studentId: 1, courseCode: 1 }, { unique: true });

studentCourseSchema.virtual('courseDetails', {
    ref: 'Course',            // Model to link to
    localField: 'courseCode', // Field in StudentCourse
    foreignField: 'courseCode', // Field in Course to match against
    justOne: true             // Since courseCode is unique, we expect only one result
});

export default mongoose.model("StudentCourse", studentCourseSchema);
