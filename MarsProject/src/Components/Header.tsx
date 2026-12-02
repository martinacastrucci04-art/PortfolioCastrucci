import { withBase } from '../paths';

function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <a href={withBase('/')} className="navbar-name">
          Martina Castrucci
        </a>

        <ul className="nav-links">
          <li>
            <a href={withBase('/about')}>About</a>
          </li>

          <li>
            <a href={withBase('/projects')}>Projects</a>
          </li>

          <li>
            <a href={withBase('/#contact')}>Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;