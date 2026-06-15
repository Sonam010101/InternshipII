import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={container}>
      <div style={content}>
        <h1 style={title}>Job Board Portal</h1>

        <p style={subtitle}>Find your dream job</p>

        <div style={buttonContainer}>
          <Link to="/jobs">
            <button style={button}>View Jobs</button>
          </Link>

          <Link to="/login">
            <button style={button}>Login</button>
          </Link>

          <Link to="/register">
            <button style={button}>Register</button>
          </Link>
        </div>
      </div>
    </div>
  );
}


const container = {
  height: "calc(100vh - 60px)", 
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #667eea, #764ba2)",
};


const content = {
  textAlign: "center",
  color: "white",
};


const title = {
  fontSize: "48px",
  marginBottom: "10px",
};


const subtitle = {
  fontSize: "18px",
  marginBottom: "30px",
};


const buttonContainer = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  alignItems: "center",
};


const button = {
  padding: "12px 25px",
  fontSize: "16px",
  backgroundColor: "#ffffff",
  color: "#333",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  width: "180px",
};

export default Home;