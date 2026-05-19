import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const STATUS_COLORS = {
  Pending: '#f39c12',
  'In Progress': '#2980b9',
  Resolved: '#27ae60',
  Rejected: '#e74c3c',
};

const ComplaintListPage = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: '', status: '' });
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      let url = '/api/complaints';
      if (search) {
        url = `/api/complaints/search?location=${search}`;
      } else {
        const params = new URLSearchParams();
        if (filters.category) params.append('category', filters.category);
        if (filters.status) params.append('status', filters.status);
        if (params.toString()) url += `?${params.toString()}`;
      }
      const res = await axios.get(url);
      setComplaints(res.data.complaints);
    } catch (err) {
      toast.error('Failed to fetch complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [filters]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this complaint?')) return;
    try {
      await axios.delete(`/api/complaints/${id}`);
      toast.success('Complaint removed');
      fetchComplaints();
    } catch {
      toast.error('Failed to delete');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>📋 All Complaints</h2>
        <button style={styles.addBtn} onClick={() => navigate('/complaints/new')}>
          + New Complaint
        </button>
      </div>

      {/* Filters */}
      <div style={styles.filterBar}>
        <input
          style={styles.searchInput}
          type="text"
          placeholder="🔍 Search by location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && fetchComplaints()}
        />
        <button style={styles.searchBtn} onClick={fetchComplaints}>Search</button>

        <select style={styles.select} value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
          <option value="">All Categories</option>
          <option>Water Supply</option>
          <option>Electricity</option>
          <option>Sanitation</option>
          <option>Roads</option>
          <option>Other</option>
        </select>

        <select style={styles.select} value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All Statuses</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
          <option>Rejected</option>
        </select>

        <button style={styles.clearBtn} onClick={() => { setFilters({ category: '', status: '' }); setSearch(''); }}>
          Clear Filters
        </button>
      </div>

      {/* Complaint Cards */}
      {loading ? (
        <p style={{ textAlign: 'center', marginTop: '40px' }}>Loading complaints...</p>
      ) : complaints.length === 0 ? (
        <p style={{ textAlign: 'center', marginTop: '40px', color: '#888' }}>No complaints found.</p>
      ) : (
        <div style={styles.grid}>
          {complaints.map((c) => (
            <div key={c._id} style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={styles.category}>{c.category}</span>
                <span style={{ ...styles.status, backgroundColor: STATUS_COLORS[c.status] || '#888' }}>
                  {c.status}
                </span>
              </div>
              <h3 style={styles.cardTitle}>{c.title}</h3>
              <p style={styles.cardText}>{c.description.substring(0, 100)}...</p>
              <div style={styles.cardMeta}>
                <span>👤 {c.name}</span>
                <span>📍 {c.location}</span>
              </div>
              <div style={styles.cardActions}>
                <button style={styles.editBtn} onClick={() => navigate(`/complaints/${c._id}/status`)}>
                  Update Status
                </button>
                <button style={styles.aiBtn} onClick={() => navigate('/ai-analysis', { state: c })}>
                  AI Analyze
                </button>
                <button style={styles.deleteBtn} onClick={() => handleDelete(c._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: '24px', backgroundColor: '#f0f2f5', minHeight: '90vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  title: { color: '#2c3e50', margin: 0 },
  addBtn: { backgroundColor: '#27ae60', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' },
  filterBar: { display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap', alignItems: 'center' },
  searchInput: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #ddd', flex: '1', minWidth: '200px', fontSize: '14px' },
  searchBtn: { padding: '8px 16px', backgroundColor: '#2980b9', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  select: { padding: '8px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px' },
  clearBtn: { padding: '8px 14px', backgroundColor: '#95a5a6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' },
  card: { backgroundColor: '#fff', borderRadius: '10px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '10px' },
  category: { fontSize: '12px', backgroundColor: '#ecf0f1', padding: '3px 8px', borderRadius: '12px', color: '#555' },
  status: { fontSize: '12px', color: '#fff', padding: '3px 8px', borderRadius: '12px' },
  cardTitle: { margin: '0 0 8px', color: '#2c3e50', fontSize: '16px' },
  cardText: { color: '#666', fontSize: '13px', marginBottom: '12px' },
  cardMeta: { display: 'flex', gap: '16px', fontSize: '12px', color: '#888', marginBottom: '14px' },
  cardActions: { display: 'flex', gap: '8px' },
  editBtn: { flex: 1, padding: '7px', backgroundColor: '#f39c12', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px' },
  aiBtn: { flex: 1, padding: '7px', backgroundColor: '#8e44ad', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px' },
  deleteBtn: { flex: 1, padding: '7px', backgroundColor: '#e74c3c', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '12px' },
};

export default ComplaintListPage;
