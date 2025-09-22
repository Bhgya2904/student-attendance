import React, { useEffect, useState } from 'react';
import API from '../api/api.jsx';
import Navbar from '../components/Navbar.jsx';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

function AttendanceSummaryPage() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await API.get('/attendance/summary');
        setSummary(res.data);
      } catch (e) {
        console.error(e);
      }
    };
    fetchSummary();
  }, []);

  if (!summary) return <p className="p-4">Loading...</p>;

  const COLORS = ['#22c55e', '#ef4444'];
  const pieData = [
    { name: 'Present', value: summary.overall.present },
    { name: 'Absent', value: summary.overall.absent },
  ];

  return (
    <div>
      <Navbar />
      <div className="max-w-5xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Attendance Summary</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white shadow p-4">
            <h3 className="text-lg font-semibold mb-2">Overall Attendance</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <p className="text-center font-medium mt-2">{summary.overall.percentage.toFixed(2)}%</p>
          </div>
          <div className="bg-white shadow p-4">
            <h3 className="text-lg font-semibold mb-2">Daily Attendance</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={summary.perDate}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(d) => new Date(d).toLocaleDateString()} />
                <YAxis />
                <Tooltip labelFormatter={(d) => new Date(d).toLocaleDateString()} />
                <Bar dataKey="percentage" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white shadow p-4 mt-6">
          <h3 className="text-lg font-semibold mb-2">Student-wise Attendance</h3>
          <table className="w-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Student</th>
                <th className="p-2 border">Present</th>
                <th className="p-2 border">Total</th>
                <th className="p-2 border">%</th>
              </tr>
            </thead>
            <tbody>
              {summary.perStudent.map((s) => (
                <tr key={s.student}>
                  <td className="border p-2">{s.student}</td>
                  <td className="border p-2">{s.present}</td>
                  <td className="border p-2">{s.total}</td>
                  <td className="border p-2">{s.percentage.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AttendanceSummaryPage;
