import { adminReports } from "../data/dummyData";

function AdminDashboard({ onLogout }) {
  return (
    <>
      <div className="header">
        <h2>🛠 Admin Dashboard</h2>
        <button className="btn logout" onClick={onLogout}>Logout</button>
      </div>

      <div className="content">
        <div className="card-grid">
          {adminReports.map((r, i) => (
            <div className="card" key={i}>
              <p><b>Student:</b> {r.student}</p>
              <p><b>Course:</b> {r.course}</p>
              <p><b>Progress:</b> {r.progress}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
