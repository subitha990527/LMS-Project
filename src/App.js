import { useState } from "react";
import Login from "./components/Login";
import StudentDashboard from "./components/StudentDashboard";
import TrainerDashboard from "./components/TrainerDashboard";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const [role, setRole] = useState(null);

  return (
    <div>
      {!role && <Login onLogin={setRole} />}

      {role === "student" && <StudentDashboard onLogout={() => setRole(null)} />}
      {role === "trainer" && <TrainerDashboard onLogout={() => setRole(null)} />}
      {role === "admin" && <AdminDashboard onLogout={() => setRole(null)} />}
    </div>
  );
}

export default App;
