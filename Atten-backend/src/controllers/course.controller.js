import mongoose from 'mongoose';
import Course from "../models/Course.js";
import ClassSchedule from "../models/ClassSchedule.js";
import StudentCourse from "../models/StudentCourse.js";
import StudentAttendance from "../models/StudentAttendance.js";

export const createCourse = async (req, res, next) => {
  try {
    const adminId = req.user.id;
    const { courseCode, courseName, description } = req.body;

    if (!courseCode || !courseName) {
      return res.status(400).json({ message: 'Course code and name are required' });
    }
    const courseCodeExists = await Course.findOne({ courseCode: courseCode.toUpperCase() });
    if (courseCodeExists) {
      return res.status(400).json({ message: 'Course code already exists' });
    }
    
    const course = new Course({ 
        courseCode: courseCode.toUpperCase(),
        courseName, 
        description, 
        adminId 
    });

    await course.save();

    res.status(201).json({ success: true, course: course });
  } catch (error) {
    next(error);
  }
};

export const updateCourse = async (req, res, next) => {
    const { courseId } = req.params;
    const session = await mongoose.startSession(); 
    session.startTransaction();
    
    try {
        const adminId = req.user.id;
        const { courseCode, courseName, description } = req.body;

        // 1. Find the existing course and verify ownership
        const course = await Course.findOne({ _id: courseId, adminId: adminId }).session(session);

        if (!course) {
            // Throw CastError for 404 handling by error.middleware
            const error = new Error(`Resource not found with id of ${courseId} or access denied`);
            error.name = 'CastError'; 
            throw error;
        }

        const oldCourseCode = course.courseCode;
        const newCourseCode = courseCode ? courseCode.toUpperCase() : oldCourseCode;
        
        // Check if courseCode is actually changing
        const isCodeChanging = oldCourseCode !== newCourseCode;

        // 2. Update the Course document
        course.courseCode = newCourseCode;
        course.courseName = courseName || course.courseName;
        course.description = description || course.description;
        await course.save({ session }); // Use session here!

        // 3. Update related documents if the course code was changed
        if (isCodeChanging) {
            // Update Class Schedules
            await ClassSchedule.updateMany(
                { courseCode: oldCourseCode },
                { $set: { courseCode: newCourseCode } },
                { session }
            );

            // Update Student Enrollments
            await StudentCourse.updateMany(
                { courseCode: oldCourseCode },
                { $set: { courseCode: newCourseCode } },
                { session }
            );
        }

        await session.commitTransaction();
        session.endSession();
        
        res.status(200).json({ success: true, message: "Course updated successfully.", course });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
};

export const deleteCourse = async (req, res, next) => {
    const { courseId } = req.params;
    const session = await mongoose.startSession(); 
    session.startTransaction();

    try {
        const adminId = req.user.id;
        
        // 1. Find and delete the Course (and verify ownership)
        const course = await Course.findOneAndDelete({ _id: courseId, adminId: adminId }).session(session);

        if (!course) {
            const error = new Error(`Resource not found with id of ${courseId} or access denied`);
            error.name = 'CastError'; 
            throw error;
        }
        
        const courseCodeToDelete = course.courseCode;
        
        // 2. Find all class schedules linked to this course
        const schedules = await ClassSchedule.find({ courseCode: courseCodeToDelete }).session(session);
        const scheduleIds = schedules.map(s => s._id);

        // 3. Delete all Student Attendance records linked to these schedules
        if (scheduleIds.length > 0) {
            await StudentAttendance.deleteMany(
                { scheduleId: { $in: scheduleIds } },
                { session }
            );
        }

        // 4. Delete all Class Schedules for this course
        await ClassSchedule.deleteMany(
            { courseCode: courseCodeToDelete },
            { session }
        );

        // 5. Delete all Student Enrollments for this course
        await StudentCourse.deleteMany(
            { courseCode: courseCodeToDelete },
            { session }
        );

        await session.commitTransaction();
        session.endSession();

        res.status(200).json({ success: true, message: `Course (${course.courseCode}) and all related data deleted successfully.` });

    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error);
    }
};

export const getUserCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ adminId: req.user.id }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, courses: courses });
  } catch (error) {
    next(error);
  }
};