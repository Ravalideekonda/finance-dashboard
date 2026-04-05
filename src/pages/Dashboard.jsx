import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState([]);

  // 🔄 Load + Sync data
  useEffect(() => {
    const loadData = () => {
      const saved =
        JSON.parse(localStorage.getItem("transactions")) || [];
      setData(saved);
    };

    loadData();
    window.addEventListener("storage", loadData);

    return () => window.removeEventListener("storage", loadData);
  }, []);

  // 💰 CALCULATIONS
  const income = data
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = data
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  // 📊 PIE DATA (category)
  const categoryMap = {};
  data.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const pieData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  // 📈 LINE DATA (balance trend)
  const monthMap = {};
  data.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", {
      month: "short",
    });

    monthMap[month] =
      (monthMap[month] || 0) +
      (t.type === "income" ? t.amount : -t.amount);
  });

  const lineData = Object.keys(monthMap).map((key) => ({
    month: key,
    balance: monthMap[key],
  }));

  // 📊 BAR DATA (income vs expense)
  const monthlyMap = {};
  data.forEach((t) => {
    const month = new Date(t.date).toLocaleString("default", {
      month: "short",
    });

    if (!monthlyMap[month]) {
      monthlyMap[month] = { month, income: 0, expense: 0 };
    }

    if (t.type === "income") {
      monthlyMap[month].income += t.amount;
    } else {
      monthlyMap[month].expense += t.amount;
    }
  });

  const barData = Object.values(monthlyMap);

  return (
    <div>
      <h2>Dashboard</h2>

      {/* 💳 CARDS */}
      <div className="cards">
        <Card title="Balance" value={`₹${balance}`} />
        <Card title="Income" value={`₹${income}`} />
        <Card title="Expenses" value={`₹${expenses}`} />
      </div>

      {/* 📊 CHARTS */}
      <div className="charts">
        {/* PIE */}
        <div className="chart-box">
          <h3>Spending Breakdown</h3>
          {pieData.length > 0 ? (
            <PieChart width={300} height={200}>
              <Pie data={pieData} dataKey="value" outerRadius={70}>
                {pieData.map((_, i) => (
                  <Cell key={i} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          ) : (
            <p>No expense data</p>
          )}
        </div>

        {/* LINE */}
        <div className="chart-box">
          <h3>Balance Trend</h3>
          {lineData.length > 0 ? (
            <LineChart width={300} height={200} data={lineData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line dataKey="balance" />
            </LineChart>
          ) : (
            <p>No data</p>
          )}
        </div>

        {/* BAR */}
        <div className="chart-box">
          <h3>Monthly Income vs Expense</h3>
          {barData.length > 0 ? (
            <BarChart width={350} height={250} data={barData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="income" fill="#4ade80" />
              <Bar dataKey="expense" fill="#f87171" />
            </BarChart>
          ) : (
            <p>No data</p>
          )}
        </div>
      </div>
    </div>
  );
}

// 🔹 CARD COMPONENT
function Card({ title, value }) {
  return (
    <div className="card">
      <p>{title}</p>
      <h3>{value}</h3>
    </div>
  );
}