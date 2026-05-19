import React, { useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

const URGENCY_COLORS = {
  Low: '#27ae60',
  Medium: '#f39c12',
  High: '#e67e22',
  Critical: '#e74c3c',
};

const AIAnalysisPage = () => {
  const location = useLocation();
  const prefilled = location.state || {};

  const [form, setForm] = useState({
    title: prefilled.title || '',
    description: prefilled.description || '',
    category: prefilled.category || 'Water Supply',
    location: prefilled.location || '',
    complaintId: prefilled._id || '',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleAnalyze = async () => {
    if (!form.title || !form.description) {
      toast.warning('Title and description are required');
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await axios.post('/api/ai/analyze', form);
      setResult(res.data.analysis);
      toast.success('AI analysis completed!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'AI analysis failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🤖 AI Complaint Analyzer</h2>

        <div style={styles.group}>
          <label style={styles.label}>Complaint Title *</label>
          <input style={styles.input} name="title" value={form.title} onChange={handleChange} placeholder="Enter complaint title" />
        </div>

        <div style={styles.group}>
          <label style={styles.label}>Description *</label>
          <textarea
            style={{ ...styles.input, height: '100px', resize: 'vertical' }}
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the complaint in detail"
          />
        </div>

        <div style={styles.row}>
          <div style={styles.group}>
            <label style={styles.label}>Category</label>
            <select style={styles.input} name="category" value={form.category} onChange={handleChange}>
              <option>Water Supply</option>
              <option>Electricity</option>
              <option>Sanitation</option>
              <option>Roads</option>
              <option>Other</option>
            </select>
          </div>
          <div style={styles.group}>
            <label style={styles.label}>Location</label>
            <input style={styles.input} name="location" value={form.location} onChange={handleChange} placeholder="e.g., Ghaziabad" />
          </div>
        </div>

        <button style={styles.btn} onClick={handleAnalyze} disabled={loading}>
          {loading ? '🔄 Analyzing...' : '🚀 Analyze with AI'}
        </button>

        {/* AI Result */}
        {result && (
          <div style={styles.resultBox}>
            <h3 style={styles.resultTitle}>📊 Analysis Results</h3>

            <div style={styles.resultItem}>
              <span style={styles.resultLabel}>⚡ Urgency Level:</span>
              <span style={{ ...styles.badge, backgroundColor: URGENCY_COLORS[result.urgency] || '#888' }}>
                {result.urgency}
              </span>
            </div>

            <div style={styles.resultItem}>
              <span style={styles.resultLabel}>🏢 Responsible Department:</span>
              <span style={styles.resultValue}>{result.department}</span>
            </div>

            <div style={styles.resultSection}>
              <span style={styles.resultLabel}>📝 Summary:</span>
              <p style={styles.resultText}>{result.summary}</p>
            </div>

            <div style={styles.resultSection}>
              <span style={styles.resultLabel}>💬 Auto-Generated Response:</span>
              <p style={{ ...styles.resultText, backgroundColor: '#eaf4fb', padding: '12px', borderRadius: '6px', borderLeft: '4px solid #2980b9' }}>
                {result.autoResponse}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '30px', backgroundColor: '#f0f2f5', minHeight: '90vh' },
  card: { maxWidth: '700px', margin: '0 auto', backgroundColor: '#fff', padding: '32px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  title: { marginBottom: '24px', color: '#2c3e50' },
  row: { display: 'flex', gap: '16px' },
  group: { marginBottom: '16px', flex: 1 },
  label: { display: 'block', marginBottom: '6px', fontWeight: '600', color: '#555', fontSize: '14px' },
  input: { width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '13px', backgroundColor: '#8e44ad', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer', marginTop: '8px', fontWeight: '600' },
  resultBox: { marginTop: '28px', padding: '20px', backgroundColor: '#fafafa', borderRadius: '10px', border: '1px solid #e0e0e0' },
  resultTitle: { marginBottom: '16px', color: '#2c3e50' },
  resultItem: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' },
  resultLabel: { fontWeight: '600', color: '#555', fontSize: '14px' },
  resultValue: { color: '#333', fontSize: '14px' },
  badge: { color: '#fff', padding: '4px 12px', borderRadius: '12px', fontSize: '13px', fontWeight: '600' },
  resultSection: { marginBottom: '14px' },
  resultText: { color: '#444', fontSize: '14px', marginTop: '6px', lineHeight: '1.6' },
};

export default AIAnalysisPage;
