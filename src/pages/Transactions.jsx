import { useState, useEffect } from "react";

export default function Transactions({ role }) {
  const [data, setData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    date: "", amount: "", category: "", type: "expense",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("transactions")) || [];
    setData(saved);
  }, []);

  const handleSave = () => {
    if (!form.date || !form.amount || !form.category) {
      alert("Fill all fields"); return;
    }

    if (editId) {
      const updated = data.map(i => i.id===editId ? {...form,id:editId,amount:+form.amount} : i);
      setData(updated);
      localStorage.setItem("transactions", JSON.stringify(updated));
    } else {
      const newItem = {...form,id:Date.now(),amount:+form.amount};

      setData(prev => {
        const updated = [newItem,...prev];
        localStorage.setItem("transactions", JSON.stringify(updated));
        window.dispatchEvent(new Event("storage"));
        return updated;
      });
    }

    setShowModal(false);
    setEditId(null);
    setForm({date:"",amount:"",category:"",type:"expense"});
  };

  const handleDelete = (id) => {
    const updated = data.filter(i=>i.id!==id);
    setData(updated);
    localStorage.setItem("transactions", JSON.stringify(updated));
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditId(item.id);
    setShowModal(true);
  };

  return (
    <div>
      <h2>Transactions</h2>

      {role==="admin" && (
        <button className="add-btn" onClick={()=>setShowModal(true)}>+ Add</button>
      )}

      <table>
        <thead>
          <tr>
            <th>Date</th><th>Amount</th><th>Category</th><th>Type</th>
            {role==="admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map(t=>(
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>₹{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
              {role==="admin" && (
                <td>
                  <button onClick={()=>handleEdit(t)}>Edit</button>
                  <button onClick={()=>handleDelete(t.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>{editId?"Edit":"Add"}</h3>

            <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
            <input type="number" placeholder="Amount" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/>
            <input placeholder="Category" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/>

            <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <button onClick={handleSave}>Save</button>
            <button onClick={()=>setShowModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}