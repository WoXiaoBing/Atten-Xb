import express from 'express';
import auth from '../middleware/auth.middleware.js';
import { createCourse, getUserCourses, updateCourse, deleteCourse } from '../controllers/course.controller.js';

const router = express.Router();

// CREATE a new course
router.post('/', auth('admin'), createCourse );

// READ all courses for the logged-in user
router.get('/my', auth('admin'), getUserCourses );

// UPDATE /api/courses/:courseId
router.patch('/:courseId', auth('admin'), updateCourse); 

// DELETE /api/courses/:courseId
router.delete('/:courseId', auth('admin'), deleteCourse);

export default router;