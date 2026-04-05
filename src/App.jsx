import { useState, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [role, setRole] = useState("viewer");

  // 🔥 Sync all pages
  useEffect(() => {
    window.dispatchEvent(new Event("storage"));
  }, [page]);

  return (
    <div className="app">
      <div className="sidebar">
        <h1>💰 Finance</h1>

        <button className={page==="dashboard"?"active":""} onClick={()=>setPage("dashboard")}>Dashboard</button>
        <button className={page==="transactions"?"active":""} onClick={()=>setPage("transactions")}>Transactions</button>
        <button className={page==="insights"?"active":""} onClick={()=>setPage("insights")}>Insights</button>

        <div>
          <label>Role</label>
          <select value={role} onChange={(e)=>setRole(e.target.value)}>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>

      <div className="content">
        {page==="dashboard" && <Dashboard />}
        {page==="transactions" && <Transactions role={role} />}
        {page==="insights" && <Insights />}
      </div>
    </div>
  );
}