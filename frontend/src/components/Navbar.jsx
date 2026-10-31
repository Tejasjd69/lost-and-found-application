import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const linkClass = ({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`;

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__brand">
          Campus Lost & Found
        </NavLink>
        <nav className="navbar__links">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/lost" className={linkClass}>
            Lost Items
          </NavLink>
          <NavLink to="/found" className={linkClass}>
            Found Items
          </NavLink>
          <NavLink to="/post" className="nav-link nav-link--cta">
            Post Item
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
