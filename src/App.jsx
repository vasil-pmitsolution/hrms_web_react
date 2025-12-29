import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SplashScreen from './features/welcome/SplashScreen';
import LoginScreen from './features/auth/LoginScreen';
import LandingScreen from './features/home/LandingScreen';
import TasksScreen from './features/tasks/TasksScreen';
import LeavesScreen from './features/leaves/LeavesScreen';
import ProfileScreen from './features/profile/ProfileScreen';
import ExpensesScreen from './features/expenses/ExpensesScreen';
import HolidaysScreen from './features/profile/screens/HolidaysScreen';
import AttendanceLogsScreen from './features/attendance/screens/AttendanceLogsScreen';
import PayrollScreen from './features/profile/screens/PayrollScreen';
import OrganizationInfoScreen from './features/profile/screens/OrganizationInfoScreen';
import SettingsScreen from './features/profile/screens/SettingsScreen';
import ProfileDetailsScreen from './features/profile/screens/ProfileDetailsScreen';
import TaskDetailsScreen from './features/tasks/TaskDetailsScreen';
import { AttendanceProvider } from './features/attendance/context/AttendanceContext';

// Simple auth check
const isAuthenticated = () => {
  return localStorage.getItem('token') !== null;
};

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

// Public Route Component (redirect to landing if already logged in)
const PublicRoute = ({ children }) => {
  return isAuthenticated() ? <Navigate to="/landing" replace /> : children;
};

function App() {
  return (
    <AttendanceProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/splash" replace />} />
          <Route path="/splash" element={<SplashScreen />} />
          <Route path="/login" element={<PublicRoute><LoginScreen /></PublicRoute>} />
          <Route path="/landing" element={<ProtectedRoute><LandingScreen /></ProtectedRoute>} />
          <Route path="/tasks" element={<ProtectedRoute><TasksScreen /></ProtectedRoute>} />
          <Route path="/leaves" element={<ProtectedRoute><LeavesScreen /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfileScreen /></ProtectedRoute>} />
          <Route path="/expenses" element={<ProtectedRoute><ExpensesScreen /></ProtectedRoute>} />
          <Route path="/holidays" element={<ProtectedRoute><HolidaysScreen /></ProtectedRoute>} />
          <Route path="/attendance-logs" element={<ProtectedRoute><AttendanceLogsScreen /></ProtectedRoute>} />
          <Route path="/payroll" element={<ProtectedRoute><PayrollScreen /></ProtectedRoute>} />
          <Route path="/organization-info" element={<ProtectedRoute><OrganizationInfoScreen /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><SettingsScreen /></ProtectedRoute>} />
          <Route path="/profile-details" element={<ProtectedRoute><ProfileDetailsScreen /></ProtectedRoute>} />
          <Route path="/task-detail" element={<ProtectedRoute><TaskDetailsScreen /></ProtectedRoute>} />
          {/* Add other routes as we implement them */}
        </Routes>
      </Router>
    </AttendanceProvider>
  );
}

export default App;
