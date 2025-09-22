import React, { useEffect, useState } from 'react';
import API from '../api/api.jsx';
import ToggleButton from '../components/ToggleButton.jsx';
import Navbar from '../components/Navbar.jsx';

function StudentListPage() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await API.get('/students');
        setStudents(res.data);
        const init = {};
        res.data.forEach((s) => (init[s._id] = 'Present'));
        setAttendance(init);
      } catch (e) {
        console.error(e);
      }
    };
    fetchStudents();
  }, []);

  const handleSubmit = async () => {
    try {
      const records = Object.entries(attendance).map(([studentId, status]) => ({ studentId, status }));
      await API.post('/attendance', { date, records });
      setMessage('✅ Attendance saved successfully!');
    } catch (e) {
      setMessage(e.response?.data?.message || '❌ Failed to save attendance');
    }
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Student List</h2>
        <div className="mb-4">
          <label className="mr-2 font-medium">Date:</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
            className="border p-2 rounded" />
        </div>
        <table className="w-full border-collapse bg-white shadow-md">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Roll No</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} className="text-center">
                <td className="border p-2">{s.rollNumber}</td>
                <td className="border p-2">{s.name}</td>
                <td className="border p-2">
                  <ToggleButton value={attendance[s._id]} onChange={(val) => setAttendance({ ...attendance, [s._id]: val })} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {message && <p className="mt-2">{message}</p>}
        <button onClick={handleSubmit} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
          Submit Attendance
        </button>
      </div>
    </div>
  );
}

export default StudentListPage;
