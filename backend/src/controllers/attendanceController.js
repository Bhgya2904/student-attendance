import Attendance from '../models/Attendance.js';
import Student from '../models/Student.js';
import Joi from 'joi';

const attendanceSchema = Joi.object({
  date: Joi.date().required(),
  records: Joi.array().items(
    Joi.object({
      studentId: Joi.string().required(),
      status: Joi.string().valid('Present', 'Absent').required()
    })
  ).min(1).required()
});

export const submitAttendance = async (req, res) => {
  try {
    const { error, value } = attendanceSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    const { date, records } = value;
    const className = req.user.className;
    const teacher = req.user._id;

    // Ensure all studentIds belong to this teacher & class
    const ids = records.map(r => r.studentId);
    const count = await Student.countDocuments({ _id: { $in: ids }, teacher, className });
    if (count !== ids.length) {
      return res.status(400).json({ message: 'Invalid students in records' });
    }

    const upserted = await Attendance.findOneAndUpdate(
      { date: new Date(date).toDateString(), className, teacher },
      {
        date: new Date(date),
        className,
        teacher,
        records: records.map(r => ({ student: r.studentId, status: r.status }))
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return res.status(201).json({ message: 'Attendance saved', attendance: upserted });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

export const getSummary = async (req, res) => {
  try {
    const { className } = req.user;
    const teacher = req.user._id;
    const { from, to } = req.query;

    const match = { className, teacher };
    if (from || to) {
      match.date = {};
      if (from) match.date.$gte = new Date(from);
      if (to) match.date.$lte = new Date(to);
    }

    const pipeline = [
      { $match: match },
      { $unwind: '$records' },
      {
        $group: {
          _id: '$records.status',
          count: { $sum: 1 },
          sessions: { $addToSet: '$date' }
        }
      },
      {
        $group: {
          _id: null,
          statusCounts: { $push: { k: '$_id', v: '$count' } },
          totalSessions: { $sum: { $size: '$sessions' } }
        }
      },
      { $project: { _id: 0, statusCounts: { $arrayToObject: '$statusCounts' }, totalSessions: 1 } }
    ];

    const overall = await Attendance.aggregate(pipeline);

    // Per-student percentage
    const perStudent = await Attendance.aggregate([
      { $match: match },
      { $unwind: '$records' },
      {
        $group: {
          _id: '$records.student',
          present: { $sum: { $cond: [{ $eq: ['$records.status', 'Present'] }, 1, 0] } },
          total: { $sum: 1 }
        }
      },
      {
        $project: {
          student: '$_id', _id: 0,
          present: 1, total: 1,
          percentage: { $multiply: [{ $divide: ['$present', '$total'] }, 100] }
        }
      }
    ]);

    // Time series per date
    const perDate = await Attendance.aggregate([
      { $match: match },
      {
        $project: {
          date: 1,
          presentCount: {
            $size: {
              $filter: {
                input: '$records',
                as: 'r',
                cond: { $eq: ['$$r.status', 'Present'] }
              }
            }
          },
          total: { $size: '$records' }
        }
      },
      {
        $project: {
          date: 1,
          presentCount: 1,
          total: 1,
          percentage: { $multiply: [{ $divide: ['$presentCount', '$total'] }, 100] }
        }
      },
      { $sort: { date: 1 } }
    ]);

    const overallObj = overall[0] || { statusCounts: {}, totalSessions: 0 };
    const totalMarked = (overallObj.statusCounts.Present || 0) + (overallObj.statusCounts.Absent || 0);
    const overallPercentage = totalMarked
      ? ((overallObj.statusCounts.Present || 0) / totalMarked) * 100
      : 0;

    return res.json({
      overall: {
        totalSessions: overallObj.totalSessions,
        totalMarked,
        present: overallObj.statusCounts.Present || 0,
        absent: overallObj.statusCounts.Absent || 0,
        percentage: overallPercentage
      },
      perStudent,
      perDate
    });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};
