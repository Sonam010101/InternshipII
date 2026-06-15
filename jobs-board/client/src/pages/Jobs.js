import { useEffect, useState } from "react";
import axios from "axios";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get("https://job-board-backend-hzdw.onrender.com/api/jobs")
      .then(res => {
        const backendJobs = res.data;

        const extraJobs = [
          { _id: "1", title: "Backend Developer", company: "Amazon", location: "Bangalore" },
          { _id: "2", title: "Data Scientist", company: "Microsoft", location: "Hyderabad" },
          { _id: "3", title: "UI/UX Designer", company: "Adobe", location: "Remote" },
          { _id: "4", title: "DevOps Engineer", company: "Netflix", location: "USA" },
          { _id: "5", title: "Full Stack Developer", company: "Meta", location: "London" },
          { _id: "6", title: "AI Engineer", company: "OpenAI", location: "Remote" },
          { _id: "7", title: "Cloud Engineer", company: "IBM", location: "Pune" },
          { _id: "8", title: "Software Tester", company: "Infosys", location: "Chennai" },
          { _id: "9", title: "Mobile App Developer", company: "Samsung", location: "Delhi" }
        ];

        setJobs([...backendJobs, ...extraJobs]);
      })
      .catch(err => console.log(err));
  }, []);

  const handleApply = async (jobId) => {
    try {
      await axios.post("https://job-board-backend-hzdw.onrender.com/api/applications",  {
        jobId: jobId,
        userId: "69d0f711751316bbaaa3f96f"
      });
//
      alert("Applied successfully");
    } catch (err) {
      alert("Error applying");
    }
  };

  return (
    <div style={container}>
      <h2 style={title}>Job Listings</h2>

      {jobs.map((job, index) => (
        <div key={index} style={card}>
          <h3>{job.title}</h3>
          <p><b>Company:</b> {job.company}</p>
          <p><b>Location:</b> {job.location}</p>

          <button onClick={() => handleApply(job._id)} style={button}>
            Apply
          </button>
        </div>
      ))}
    </div>
  );
}

export default Jobs;


const container = {
  minHeight: "calc(100vh - 60px)",
  background: "linear-gradient(135deg, #667eea, #764ba2)",
  padding: "30px",
};

const title = {
  textAlign: "center",
  color: "white",
  marginBottom: "20px",
};

const card = {
  backgroundColor: "white",
  padding: "15px",
  margin: "15px auto",
  borderRadius: "10px",
  width: "60%",
  boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
};

const button = {
  padding: "8px 15px",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};