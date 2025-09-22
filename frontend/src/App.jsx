import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import StudentListPage from './pages/StudentListPage.jsx';
import AttendanceSummaryPage from './pages/AttendanceSummaryPage.jsx';
import { useAuth } from './context/AuthContext.jsx';

function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/students" element={user ? <StudentListPage /> : <Navigate to="/login" />} />
      <Route path="/summary" element={user ? <AttendanceSummaryPage /> : <Navigate to="/login" />} />
      <Route path="*" element={<Navigate to={user ? '/students' : '/login'} />} />
    </Routes>
  );
}

export default App;
