// Adds the site base to the links
import { withBase } from '../paths';

// Top bar with my name and the menu, it shows on every page
function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        {/* My name links back to Home */}
        <a href={withBase('/')} className="navbar-name">
          Martina Castrucci
        </a>

        {/* Menu links */}
        <ul className="nav-links">
          <li>
            <a href={withBase('/about')}>About</a>
          </li>

          <li>
            <a href={withBase('/projects')}>Projects</a>
          </li>

          <li>
            {/* Contact scrolls down to the contact section on Home */}
            <a href={withBase('/#contact')}>Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;