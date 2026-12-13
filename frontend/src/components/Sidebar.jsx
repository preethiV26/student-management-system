import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">S</div>
        <div>
          <h1>Student Hub</h1>
          <span>Management Portal</span>
        </div>
      </div>

      <nav className="menu">
        <p className="menu-label">Main Menu</p>
        <NavLink to="/" end className="menu-item">Dashboard</NavLink>
        <NavLink to="/students" className="menu-item">Students</NavLink>
        <NavLink to="/registration" className="menu-item">Registration</NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="avatar">A</div>
        <div>
          <strong>Administrator</strong>
          <span>Admin account</span>
        </div>
      </div>
    </aside>
  );
}