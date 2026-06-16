import { NavLink } from 'react-router';

import './Header.css';

function Header() {
  return (
    <header className="header">
      <nav>
        <ul className="header__list">
          <li className="header__list-item">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? 'header__list-link_active' : 'header__list-link'
              }
            >
              Home
            </NavLink>
          </li>
          <li className="header__list-item">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? 'header__list-link_active' : 'header__list-link'
              }
            >
              About
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export { Header };
