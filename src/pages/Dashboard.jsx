
import { useNavigate } from "react-router-dom";
import { collegeConfig } from "../config/collegeConfig";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h2>{collegeConfig.collegeName} - My Dashboard</h2>
        <button onClick={handleLogout}>Logout</button>
      </nav>

      <div className="dashboard-content">
        <h1>Welcome, Admin!</h1>
        <p>You have successfully logged in.</p>

        <div className="cards">
          <div className="card">
            <h3>Total Users</h3>
            <h2>120</h2>
          </div>

          <div className="card">
            <h3>Projects</h3>
            <h2>15</h2>
          </div>

          <div className="card">
            <h3>Tasks</h3>
            <h2>35</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
