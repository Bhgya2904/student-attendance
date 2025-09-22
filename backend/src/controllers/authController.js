import Teacher from '../models/Teacher.js';
import generateToken from '../utils/generateToken.js';

export const register = async (req, res) => {
  try {
    const { name, email, password, className } = req.body;
    const exists = await Teacher.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Teacher already exists' });
    const teacher = await Teacher.create({ name, email, password, className });
    return res.status(201).json({
      _id: teacher._id,
      name: teacher.name,
      email: teacher.email,
      className: teacher.className,
      token: generateToken(teacher._id),
    });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const teacher = await Teacher.findOne({ email });
    if (!teacher) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await teacher.matchPassword(password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });
    return res.json({
      _id: teacher._id,
      name: teacher.name,
      email: teacher.email,
      className: teacher.className,
      token: generateToken(teacher._id),
    });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};
