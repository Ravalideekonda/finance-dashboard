import { useEffect, useState } from "react";

export default function Insights() {
  const [data,setData]=useState([]);

  useEffect(()=>{
    const load=()=>{
      const saved=JSON.parse(localStorage.getItem("transactions"))||[];
      setData(saved);
    };
    load();
    window.addEventListener("storage",load);
    return ()=>window.removeEventListener("storage",load);
  },[]);

  return (
    <div>
      <h2>Insights</h2>
      <div className="insights">
        <div className="insight-card">Total: {data.length}</div>
      </div>
    </div>
  );
}