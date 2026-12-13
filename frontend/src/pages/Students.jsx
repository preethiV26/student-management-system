import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getStudents, deleteStudent } from '../services/api';

const LIMIT = 5;
const DEPARTMENTS = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL'];

export default function Students() {
  const location = useLocation();
  const [notice, setNotice] = useState(location.state?.message || '');
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1 });
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('');
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  // wait 400ms after typing, then search
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const params = { page, limit: LIMIT, sortBy: 'id', order: 'desc' };
        if (query) params.search = query;
        if (department) params.department = department;

        const json = await getStudents(params);
        if (!cancelled) {
          setStudents(json.data);
          setPagination(json.pagination);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [query, department, page, reloadKey]);

  async function handleDelete(student) {
    if (!window.confirm(`Delete ${student.name}?`)) return;
    try {
      await deleteStudent(student.id);
      setNotice(`${student.name} deleted`);
      if (students.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        setReloadKey((k) => k + 1);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  const totalPages = Math.max(pagination.totalPages, 1);

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Records</p>
        <h2>Students</h2>
      </div>

      {notice && <div className="notice">{notice}</div>}

      <div className="toolbar">
        <input
          className="input"
          type="search"
          placeholder="Search by name, email or roll number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="select"
          value={department}
          onChange={(e) => {
            setDepartment(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All departments</option>
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      {error && <div className="state-msg error">{error}</div>}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Student</th>
              <th>Department</th>
              <th>Year</th>
              <th>CGPA</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan="7" className="empty">Loading...</td></tr>
            )}
            {!loading && students.length === 0 && (
              <tr><td colSpan="7" className="empty">No students found</td></tr>
            )}
            {!loading && students.map((s) => (
              <tr key={s.id}>
                <td>{s.roll_number}</td>
                <td>
                  <div className="cell-name">{s.name}</div>
                  <div className="cell-sub">{s.email}</div>
                </td>
                <td>{s.department}</td>
                <td>{s.year}</td>
                <td>{s.cgpa}</td>
                <td><span className={`badge ${s.status}`}>{s.status}</span></td>
                <td>
                  <div className="row-actions">
                    <Link className="btn-sm" to={`/students/${s.id}/edit`}>Edit</Link>
                    <button className="btn-sm danger" onClick={() => handleDelete(s)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <span>{pagination.total} student(s) found</span>
        <div className="pagination-controls">
          <button
            className="btn-sm"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>
          <span>Page {page} of {totalPages}</span>
          <button
            className="btn-sm"
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}