import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AdminQueue from './pages/AdminQueue'; // Import your new Admin page

// 🔒 Protected Route Wrapper
// This checks if a token exists. If not, it kicks the user back to Login.
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Employee Route */}
        <Route 
          path="/dashboard" 
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } 
        />

        {/* Protected Admin/Mechanic Route */}
        <Route 
          path="/admin-queue" 
          element={
            <PrivateRoute>
              <AdminQueue />
            </PrivateRoute>
          } 
        />

        {/* Default redirect: If logged in, go to dashboard. If not, go to login. */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;