import { Routes, Route, Link } from 'react-router-dom';
import CustomerApp from './customer_app/App.tsx';
import EmployeeApp from './employee_app/App.tsx';
import AdminApp from './admin_app/App.tsx';
import SuperAdminApp from './super_admin_app/App.tsx';

function LandingPage() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
      {/* Overlay Navigation Links */}
    <iframe 
  src="/landing.html" 
  style={{ 
    width: '100%', 
    height: '100vh', 
    border: 'none',
    position: 'absolute',
    top: 0,
    left: 0 
  }} 
  title="Landing Page"
/>
      {/* Fullscreen iframe with the untouched landing page */}
      <iframe
        src="/landing.html"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
        }}
        title="Landing Page"
      />
    </div>
  );
}

export default function App() {
  return (
 <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/customer" element={<CustomerApp />} />
      <Route path="/employee" element={<EmployeeApp />} />
      <Route path="/admin" element={<AdminApp />} /> 
      <Route path="/super-admin" element={<SuperAdminApp />} />
    </Routes>
  );
}