
import { useState } from "react";
import "./App.css";

const equipmentFields = {
  Desktop: [
    ["age", "Equipment Age (Years)", "3"],
    ["temperature", "CPU Temperature (°C)", "65"],
    ["cpu", "CPU Usage (%)", "70"],
    ["ram", "RAM Usage (%)", "60"],
    ["disk", "Disk Health (%)", "90"],
    ["fan", "Fan RPM", "1200"],
    ["usage", "Daily Usage (Hours)", "8"],
    ["faults", "Previous Faults", "0"]
  ],
  CCTV: [
    ["age", "Equipment Age (Years)", "3"],
    ["uptime", "Uptime (%)", "98"],
    ["drops", "Connection Drops", "2"],
    ["latency", "Network Latency (ms)", "30"],
    ["packet", "Packet Loss (%)", "1"],
    ["power", "Power Status (1 = Normal)", "1"],
    ["faults", "Previous Faults", "0"]
  ],
  AC: [
    ["age", "Equipment Age (Years)", "4"],
    ["hours", "Operating Hours/Day", "8"],
    ["room", "Room Temperature (°C)", "30"],
    ["supply", "Supply Air Temperature (°C)", "18"],
    ["power", "Power Consumption (kW)", "1.5"],
    ["filter", "Filter Condition (%)", "90"],
    ["faults", "Previous Faults", "0"]
  ]
};

function App() {
  const [page, setPage] = useState("Dashboard");
  const [type, setType] = useState("Desktop");
  const [data, setData] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const equipment = [
    { id: "PC-001", name: "Computer Lab Desktop", type: "Desktop" },
    { id: "CCTV-001", name: "Main Gate Camera", type: "CCTV" },
    { id: "AC-001", name: "Computer Lab AC", type: "AC" },
    { id: "PC-002", name: "Library Desktop", type: "Desktop" }
  ];

  function changeType(value) {
    setType(value);
    setData({});
    setResult(null);
    setError("");
  }

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
    setResult(null);
    setError("");
  }

  function analyzeEquipment(e) {
    e.preventDefault();

    const values = {};

    for (const [key] of equipmentFields[type]) {
      const value = data[key];

      if (value === undefined || value.trim() === "" ||
          !Number.isFinite(Number(value)) || Number(value) < 0) {
        setError("Please enter valid values in all fields.");
        return;
      }

      values[key] = Number(value);
    }

    let score = 0;

    score += Math.min(values.age, 10) * 3;
    score += Math.min(values.faults, 10) * 8;

    if (type === "Desktop") {
      if (values.temperature > 80) score += 30;
      if (values.cpu > 90) score += 15;
      if (values.disk < 50) score += 25;
    }

    if (type === "CCTV") {
      if (values.uptime < 90) score += 20;
      if (values.drops > 10) score += 20;
      if (values.packet > 5) score += 20;
      if (values.power === 0) score += 30;
    }

    if (type === "AC") {
      if (values.filter < 40) score += 20;
      if (values.room - values.supply < 5) score += 20;
      if (values.hours > 12) score += 15;
    }

    const risk =
      score >= 60 ? "High" :
      score >= 30 ? "Medium" : "Low";

    setResult({
      risk,
      score,
      message:
        risk === "High"
          ? "Inspection is recommended soon."
          : risk === "Medium"
          ? "Schedule a maintenance inspection."
          : "Continue regular monitoring."
    });

    setError("");
  }

  const stats = [
    { title: "Total Equipment", value: "120", icon: "▣" },
    { title: "Low Risk", value: "82", icon: "✓", color: "green" },
    { title: "Medium Risk", value: "25", icon: "◷", color: "orange" },
    { title: "High Risk", value: "13", icon: "!", color: "red" }
  ];

  return (
    <div className="app">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>SmartPredict</h2>
            <span>AI Infrastructure</span>
          </div>
        </div>

        <p className="menu-label">MAIN MENU</p>

        <nav>
          {["Dashboard", "Prediction", "Equipment"].map(item => (
            <button
              key={item}
              className={`nav-item ${page === item ? "active" : ""}`}
              onClick={() => setPage(item)}
            >
              {item === "Dashboard" ? "▦" :
               item === "Prediction" ? "◈" : "▣"}
              <span>{item}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="status-dot"></span>
            Frontend Demo Active
          </div>
          <p>SmartPredict AI v1.0</p>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h2>{page}</h2>
            <p>SmartPredict AI | Predictive Maintenance System</p>
          </div>

          <div className="user-profile">
            <span className="user-avatar">S</span>
            <div>
              <strong>Admin</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        {page === "Dashboard" && (
          <section>
            <div className="welcome">
              <div>
                <h1>Welcome to SmartPredict AI</h1>
                <p>Monitor equipment health and estimate maintenance risk.</p>
              </div>
              <span className="welcome-icon">✦</span>
            </div>

            <div className="stats-grid">
              {stats.map(stat => (
                <div className="stat-card" key={stat.title}>
                  <div className={`stat-icon ${stat.color || ""}`}>
                    {stat.icon}
                  </div>
                  <p>{stat.title}</p>
                  <h2>{stat.value}</h2>
                </div>
              ))}
            </div>

            <div className="section-heading">
              <h2>Equipment Overview</h2>
              <span>Sample Dashboard Data</span>
            </div>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Equipment</th>
                    <th>Category</th>
                    <th>Estimated Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Desktop PC 01", "Desktop", "Low"],
                    ["CCTV Camera 04", "CCTV", "High"],
                    ["AC Unit 02", "AC", "Medium"],
                    ["Desktop PC 08", "Desktop", "Low"]
                  ].map(row => (
                    <tr key={row[0]}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                      <td>
                        <span className={`risk-badge ${row[2].toLowerCase()}`}>
                          {row[2]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="demo-note">
              Dashboard numbers are illustrative sample data, not actual college records.
            </p>
          </section>
        )}

        {page === "Prediction" && (
          <section>
            <div className="prediction-intro">
              <h1>AI Equipment Prediction</h1>
              <p>Enter equipment parameters to analyze maintenance risk.</p>
            </div>

            <div className="prediction-card">
              <label className="form-label">Select Equipment</label>

              <div className="equipment-tabs">
                {Object.keys(equipmentFields).map(item => (
                  <button
                    key={item}
                    type="button"
                    className={type === item ? "selected" : ""}
                    onClick={() => changeType(item)}
                  >
                    {item === "Desktop" ? "▣" :
                     item === "CCTV" ? "◉" : "❄"} {item}
                  </button>
                ))}
              </div>

              <form onSubmit={analyzeEquipment}>
                <div className="form-grid">
                  {equipmentFields[type].map(field => (
                    <div className="form-group" key={field[0]}>
                      <label>{field[1]}</label>
                      <input
                        type="number"
                        step="any"
                        min="0"
                        name={field[0]}
                        placeholder={field[2]}
                        value={data[field[0]] || ""}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  ))}
                </div>

                {error && <p className="error-message">{error}</p>}

                <button className="analyze-btn" type="submit">
                  Analyze Equipment →
                </button>
              </form>

              {result && (
                <div className="result-card">
                  <h2>Analysis Result</h2>
                  <div className={`risk-result ${result.risk.toLowerCase()}`}>
                    {result.risk} Risk
                  </div>
                  <p>{result.message}</p>
                  <p className="demo-note">
                    Demo risk score: {result.score}. This is a rule-based
                    demonstration, not a trained ML prediction or probability.
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {page === "Equipment" && (
          <section>
            <div className="section-heading">
              <div>
                <h1>Equipment Management</h1>
                <p>View registered equipment records.</p>
              </div>
            </div>

            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Equipment ID</th>
                    <th>Equipment Name</th>
                    <th>Category</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {equipment.map(item => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.type}</td>
                      <td>
                        <span className="risk-badge low">Demo Record</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="demo-note">
              These are sample records. Database integration is pending.
            </p>
          </section>
        )}

      </main>
    </div>
  );
}

export default App;
