import { BrowserRouter, Routes, Route } from 'react-router-dom';
import{AuthProvider} from './auth/AuthContext';
import Login from './auth/Login';
import BoardList from './pages/BoardList';
import ProtectedRoute from './auth/ProtectedRoute';
import Register from './auth/Register';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route 
              path='/admin'
              element={
                <ProtectedRoute role="ROLE_ADMIN">
                  {/* <AdminDashboard /> */}
                </ProtectedRoute>
              }
            />
            <Route path='/boards' element={
              <ProtectedRoute>
                <BoardList />
              </ProtectedRoute>
            } />
            <Route path="*" element={<Login />} />
          </Routes>
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
