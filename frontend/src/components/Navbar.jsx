import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>AI Resume Analyzer</h2>

      <ul className="nav-links">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;