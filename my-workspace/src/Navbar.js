import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
      <div className="container-fluid">
        <a className="navbar-brand" href="#home">
          My Workspace
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a
                className="nav-link"
                href="#home"
                onClick={() => setOpen(false)}
              >
                Home
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link"
                href="#work"
                onClick={() => setOpen(false)}
              >
                Work Task
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link"
                href="#tech"
                onClick={() => setOpen(false)}
              >
                Technology Learn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
