import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{
      backgroundColor: "#333",
      padding: "10px",
      display: "flex",
      justifyContent: "space-around"
    }}>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/jobs" style={linkStyle}>Jobs</Link>
      <Link to="/login" style={linkStyle}>Login</Link>
      <Link to="/register" style={linkStyle}>Register</Link>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px"
};

export default Navbar;