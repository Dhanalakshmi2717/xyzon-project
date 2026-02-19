import logo from "../assets/logo.png";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <img src={logo} className="logo" />

        <nav className="nav">
          <a>Home</a>
          <a>About</a>
          <a>Programs</a>
          <a>Events</a>
          <a>Internships</a>
          <a>Services</a>
          <a>Success Stories</a>
          <a>Contact</a>
        </nav>

        <div className="auth">
          <button className="signin">Sign In</button>
          <button className="signup">Sign Up</button>
        </div>
      </div>
    </header>
  );
}

export default Header;