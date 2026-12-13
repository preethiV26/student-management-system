import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Registration from './pages/Registration';
import EditStudent from './pages/EditStudent';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />
        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/students/:id/edit" element={<EditStudent />} />
            <Route path="/registration" element={<Registration />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}