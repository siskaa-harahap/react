import { Link, Outlet } from "react-router-dom";
import api from "./api";
import "./dashboard.css";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    window.location.replace("/login");
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2 className="admin-title">🏥RSUD HAT</h2>

        <ul className="menu-list">
          <li className="active">Dashboard</li>
          <li onClick={() => window.location.replace("/pasien")}>Data Pasien</li>
        </ul>
      </aside>

      <div className="admin-main">
        <header className="admin-header">
          <span>Dashboard</span>

          <div className="user-area">
            {user?.name}
            <button onClick={logout}>Logout</button>
          </div>
        </header>

        <div className="admin-content">
          <div className="dashboard-cards">
            <div className="card card-pasien">
            <h4>Pasien</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
