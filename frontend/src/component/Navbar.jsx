import "./styles/style.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="container nav-wrapper">

        <div className="logo">
          <h2>DPDOB</h2>
          <span>BUSINESS HUB</span>
        </div>

        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">About</a></li>
        </ul>

        <button className="login-btn">
          Login
        </button>

      </div>

    </nav>
  );
}

export default Navbar;