import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const ComplaintFormPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    title: '',
    description: '',
    category: 'Water Supply',
    location: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/complaints', form);
      toast.success('Complaint submitted successfully!');
      navigate('/complaints');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>📋 Register Complaint</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.row}>
            <div style={styles.group}>
              <label style={styles.label}>Name *</label>
              <input style={styles.input} type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" />
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Email *</label>
              <input style={styles.input} type="email" name="email" value={form.email} onChange={handleChange} required placeholder="Your email" />
            </div>
          </div>

          <div style={styles.group}>
            <label style={styles.label}>Complaint Title *</label>
            <input style={styles.input} type="text" name="title" value={form.title} onChange={handleChange} required placeholder="Brief title of your complaint" />
          </div>

          <div style={styles.group}>
            <label style={styles.label}>Description *</label>
            <textarea
              style={{ ...styles.input, height: '100px', resize: 'vertical' }}
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              placeholder="Describe your complaint in detail"
            />
          </div>

          <div style={styles.row}>
            <div style={styles.group}>
              <label style={styles.label}>Category *</label>
              <select style={styles.input} name="category" value={form.category} onChange={handleChange}>
                <option>Water Supply</option>
                <option>Electricity</option>
                <option>Sanitation</option>
                <option>Roads</option>
                <option>Other</option>
              </select>
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Location *</label>
              <input style={styles.input} type="text" name="location" value={form.location} onChange={handleChange} required placeholder="e.g., Ghaziabad" />
            </div>
          </div>

          <button style={styles.btn} type="submit" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Complaint'}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '30px', backgroundColor: '#f0f2f5', minHeight: '90vh' },
  card: { maxWidth: '700px', margin: '0 auto', backgroundColor: '#fff', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  title: { marginBottom: '24px', color: '#2c3e50' },
  row: { display: 'flex', gap: '16px' },
  group: { marginBottom: '16px', flex: 1 },
  label: { display: 'block', marginBottom: '6px', color: '#555', fontWeight: '600', fontSize: '14px' },
  input: { width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '12px', backgroundColor: '#2980b9', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer', marginTop: '8px' },
};

export default ComplaintFormPage;
