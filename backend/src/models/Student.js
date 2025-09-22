import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    rollNumber: { type: String, required: true },
    name: { type: String, required: true },
    className: { type: String, required: true }, // aligns with teacher.className
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher', required: true },
  },
  { timestamps: true }
);

studentSchema.index({ rollNumber: 1, className: 1, teacher: 1 }, { unique: true });

const Student = mongoose.model('Student', studentSchema);
export default Student;
