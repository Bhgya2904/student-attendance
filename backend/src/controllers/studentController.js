import Student from '../models/Student.js';

export const getStudents = async (req, res) => {
  try {
    const teacherId = req.user._id;
    const { className } = req.user;
    const students = await Student.find({ teacher: teacherId, className }).sort({ rollNumber: 1 });
    return res.json(students);
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};
