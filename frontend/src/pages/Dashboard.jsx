import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStudents } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, active: 0, departments: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const json = await getStudents({ limit: 100 });
        const students = json.data;
        setStats({
          total: json.pagination.total,
          active: students.filter((s) => s.status === 'active').length,
          departments: new Set(students.map((s) => s.department)).size,
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Overview</p>
        <h2>Dashboard</h2>
      </div>

      <div className="hero">
        <span className="tag">Student Management System</span>
        <h3>Welcome back!</h3>
        <p>Everything you need to manage your students, all in one place.</p>
        <Link to="/registration" className="btn">+ Add New Student</Link>
      </div>

      {loading && <div className="state-msg">Loading...</div>}
      {error && <div className="state-msg error">Could not load data: {error}</div>}

      {!loading && !error && (
        <div className="stats">
          <div className="stat-card">
            <p className="stat-title">Total Students</p>
            <h4>{stats.total}</h4>
            <p className="stat-sub">Registered students</p>
          </div>
          <div className="stat-card">
            <p className="stat-title">Active Students</p>
            <h4>{stats.active}</h4>
            <p className="stat-sub">Currently active</p>
          </div>
          <div className="stat-card">
            <p className="stat-title">Departments</p>
            <h4>{stats.departments}</h4>
            <p className="stat-sub">Across all students</p>
          </div>
        </div>
      )}
    </>
  );
}