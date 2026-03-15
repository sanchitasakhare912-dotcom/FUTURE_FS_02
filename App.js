import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LeadForm from './components/LeadForm';

function App() {
  const [leads, setLeads] = useState([]);

  const fetchLeads = async () => {
    const res = await axios.get('http://localhost:5000/api/leads');
    setLeads(res.data);
  };

  useEffect(() => { fetchLeads(); }, []);

  const updateStatus = async (id, status) => {
    await axios.patch(`http://localhost:5000/api/leads/${id}`, { status });
    fetchLeads();
  };

  return (
    <div className="App" style={{ padding: '20px' }}>
      <h1>Mini CRM - Lead Management</h1>
      <LeadForm onLeadAdded={fetchLeads} />
      
      <table border="1" cellPadding="10" style={{ width: '100%', textAlign: 'left' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map(lead => (
            <tr key={lead._id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td><strong>{lead.status}</strong></td>
              <td>
                <select onChange={(e) => updateStatus(lead._id, e.target.value)} value={lead.status}>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Lost">Lost</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;