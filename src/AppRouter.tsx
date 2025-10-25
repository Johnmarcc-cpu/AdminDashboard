// src/AppRouter.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import GenerateQRCode from './pages/GenerateQRCode';
import AttendanceRecords from './pages/AttendanceRecords';
import StudentManagement from './pages/StudentManagement';
import Settings from './pages/Settings';

const AppRouter: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/generate-qr" element={<GenerateQRCode />} />
        <Route path="/attendance-records" element={<AttendanceRecords />} />
        <Route path="/student-management" element={<StudentManagement />} />
        {/* REMOVE THIS LINE: <Route path="/instructor-management" element={<InstructorManagement />} /> */}
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;