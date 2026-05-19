import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const ComplaintStatusPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const res = await axios.get(`/api/complaints/${id}`);
        setComplaint(res.data.complaint);
        setStatus(res.data.complaint.status);
      } catch {
        toast.error('Failed to load complaint');
        navigate('/complaints');
      } finally {
        setLoading(false);
      }
    };
    fetchComplaint();
  }, [id]);

  const handleUpdate = async () => {
    setUpdating(true);
    try {
      await axios.put(`/api/complaints/${id}`, { status });
      toast.success('Updated status shown');
      navigate('/complaints');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '60px' }}>Loading...</p>;
  if (!complaint) return null;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>✏️ Update Complaint Status</h2>

        <div style={styles.field}>
          <strong>Title:</strong> {complaint.title}
        </div>
        <div style={styles.field}>
          <strong>By:</strong> {complaint.name} ({complaint.email})
        </div>
        <div style={styles.field}>
          <strong>Category:</strong> {complaint.category}
        </div>
        <div style={styles.field}>
          <strong>Location:</strong> {complaint.location}
        </div>
        <div style={styles.field}>
          <strong>Description:</strong> {complaint.description}
        </div>

        <div style={styles.group}>
          <label style={styles.label}>Update Status</label>
          <select style={styles.select} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
            <option>Rejected</option>
          </select>
        </div>

        <div style={styles.actions}>
          <button style={styles.cancelBtn} onClick={() => navigate('/complaints')}>
            Cancel
          </button>
          <button style={styles.saveBtn} onClick={handleUpdate} disabled={updating}>
            {updating ? 'Updating...' : 'Save Status'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '40px', backgroundColor: '#f0f2f5', minHeight: '90vh', display: 'flex', justifyContent: 'center' },
  card: { backgroundColor: '#fff', padding: '32px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', width: '100%', maxWidth: '550px', height: 'fit-content' },
  title: { marginBottom: '24px', color: '#2c3e50' },
  field: { marginBottom: '12px', fontSize: '14px', color: '#444', padding: '8px', backgroundColor: '#f9f9f9', borderRadius: '6px' },
  group: { marginTop: '20px', marginBottom: '20px' },
  label: { display: 'block', marginBottom: '8px', fontWeight: '600', color: '#555' },
  select: { width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '15px' },
  actions: { display: 'flex', gap: '12px' },
  cancelBtn: { flex: 1, padding: '11px', backgroundColor: '#95a5a6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '15px' },
  saveBtn: { flex: 1, padding: '11px', backgroundColor: '#27ae60', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '15px' },
};

export default ComplaintStatusPage;
