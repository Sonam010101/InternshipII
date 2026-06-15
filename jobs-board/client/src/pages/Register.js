import { useState } from "react";
import axios from "axios";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "candidate"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await axios.post("http://localhost:5000/api/auth/register", form);
    alert("Registered successfully");
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2 style={{ textAlign: "center" }}>Register</h2>

        <input name="name" placeholder="Name" onChange={handleChange} style={input} />
        <input name="email" placeholder="Email" onChange={handleChange} style={input} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} style={input} />

        <select name="role" onChange={handleChange} style={input}>
          <option value="candidate">Candidate</option>
          <option value="employer">Employer</option>
        </select>

        <button onClick={handleSubmit} style={button}>
          Register
        </button>
      </div>
    </div>
  );
}

const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "calc(100vh - 60px)",
  background: "linear-gradient(135deg, #667eea, #764ba2)" 
};

const card = {
  padding: "30px",
  borderRadius: "10px",
  width: "320px",
  backgroundColor: "white",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

const button = {
  width: "100%",
  padding: "10px",
  backgroundColor: "#28a745",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};

export default Register;