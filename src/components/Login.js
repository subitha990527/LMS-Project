function Login({ onLogin }) {
  return (
    <div className="login-box">
      <h2>📘 Digital Learning Platform</h2>
      <p>Choose your role to continue</p>

      <br />
      <button className="btn" onClick={() => onLogin("student")}>
        Student Login
      </button>
      <br /><br />

      <button className="btn" onClick={() => onLogin("trainer")}>
        Trainer Login
      </button>
      <br /><br />

      <button className="btn" onClick={() => onLogin("admin")}>
        Admin Login
      </button>
    </div>
  );
}

export default Login;
