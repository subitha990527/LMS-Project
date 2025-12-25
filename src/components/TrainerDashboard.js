import { trainerData } from "../data/dummyData";

function TrainerDashboard({ onLogout }) {
  return (
    <>
      <div className="header">
        <h2>🧑‍🏫 Trainer Dashboard</h2>
        <button className="btn logout" onClick={onLogout}>Logout</button>
      </div>

      <div className="content">
        <div className="card-grid">
          <div className="card">
            <h3>Hello, {trainerData.name}</h3>
            <p><b>Course:</b> {trainerData.course}</p>
          </div>

          <div className="card">
            <h3>Actions</h3>
            <p>View student progress</p>
            <p>Update course content</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default TrainerDashboard;
