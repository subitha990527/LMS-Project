import { studentData } from "../data/dummyData";

function StudentDashboard({ onLogout }) {
  return (
    <>
      <div className="header">
        <h2>🎓 Student Dashboard</h2>
        <button className="btn logout" onClick={onLogout}>Logout</button>
      </div>

      <div className="content">
        <div className="card-grid">
          <div className="card">
            <h3>Welcome, {studentData.name}</h3>
            <p><b>Course:</b> {studentData.course}</p>
          </div>

          <div className="card">
            <h3>Progress</h3>
            <p>{studentData.progress} Completed</p>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default StudentDashboard;
