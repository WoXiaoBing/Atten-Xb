// models/ClassSchedule.js
import mongoose from "mongoose";

const classScheduleSchema = new mongoose.Schema(
  {
    courseCode: {
      type: String,
      required: true,
    },
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    date: { type: String, required: true },     // "2025-12-25"
    day: { type: String, required: true },      // "Monday"
    startTime: { type: String, required: true },// "09:00"
    endTime: { type: String, required: true },  // "11:00"
    venue: { type: String, required: true },
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true }, 
    toObject: { virtuals: true }
  } 
);

classScheduleSchema.virtual('courseDetails', {
    ref: 'Course',            // Model to link to
    localField: 'courseCode', // Field in ClassSchedule
    foreignField: 'courseCode', // Field in Course to match against
    justOne: true             // Since courseCode is unique, we expect only one result
});

export default mongoose.model("ClassSchedule", classScheduleSchema);
