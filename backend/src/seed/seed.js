import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Teacher from '../models/Teacher.js';
import Student from '../models/Student.js';

const run = async () => {
  try {
    await connectDB();
    await mongoose.connection.db.dropDatabase();

    const teacher = await Teacher.create({
      name: 'Demo Teacher',
      email: 'teacher@example.com',
      password: 'password123',
      className: '10-A'
    });

    const students = [];
    for (let i = 1; i <= 30; i++) {
      students.push({
        rollNumber: String(i).padStart(2, '0'),
        name: `Student ${i}`,
        className: teacher.className,
        teacher: teacher._id
      });
    }
    await Student.insertMany(students);

    console.log('Seed complete');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
};

run();
