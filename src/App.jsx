import AppRoutes from './routes/AppRoutes';
import AdminDashboardRoutes from './routes/AdminDashboardRoutes';
import './App.css';
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    // <AppRoutes></AppRoutes>
    // <AdminDashboardRoutes></AdminDashboardRoutes>
    <BrowserRouter>
    <AdminDashboardRoutes />
  </BrowserRouter>
  );
}

export default App;
