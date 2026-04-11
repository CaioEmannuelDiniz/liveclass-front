import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Login } from './pages/Login/Login';
import { Register } from './pages/Register/Register';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { StudentDashboard } from './pages/StudentDashboard/StudentDashboard';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Room } from './pages/Room/Room';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path='/register' element={<Register />} />
        {/* ROTA TRAVADA: Só entra se passar pela ProtectedRoute */}
        <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>}
        />
        <Route path="/dashboardStudent" element={<ProtectedRoute> <StudentDashboard /> </ProtectedRoute>}
        />
        <Route path="/room/:code" element={<ProtectedRoute><Room /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;