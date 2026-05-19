const fetch = require('node-fetch');
const Complaint = require('../models/Complaint');

// @desc   Analyze a complaint using AI
// @route  POST /api/ai/analyze
const analyzeComplaint = async (req, res) => {
  const { complaintId, title, description, category, location } = req.body;

  try {
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required for analysis' });
    }

    const prompt = `You are an AI assistant for a Smart Complaint Management System. 
Analyze the following complaint and respond ONLY in valid JSON format (no extra text):

Title: ${title}
Description: ${description}
Category: ${category || 'Unknown'}
Location: ${location || 'Unknown'}

Respond with this exact JSON structure:
{
  "urgency": "Low | Medium | High | Critical",
  "department": "Name of the responsible department",
  "autoResponse": "A professional automated response message to the complainant",
  "summary": "A brief 1-2 sentence summary of the complaint"
}`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.CLAUDE_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 500,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      const errData = await response.json();
      return res.status(500).json({
        message: 'AI API Error',
        error: errData,
      });
    }

    const data = await response.json();
    const rawText = data.content[0].text.trim();

    // Parse JSON response from AI
    let aiResult;
    try {
      aiResult = JSON.parse(rawText);
    } catch {
      // Fallback if AI doesn't return valid JSON
      aiResult = {
        urgency: 'Medium',
        department: getDepartmentByCategory(category),
        autoResponse:
          'Thank you for your complaint. We have received it and will take necessary action shortly.',
        summary: description.substring(0, 100) + '...',
      };
    }

    // If complaintId provided, save analysis to DB
    if (complaintId) {
      await Complaint.findByIdAndUpdate(complaintId, {
        aiAnalysis: aiResult,
      });
    }

    res.status(200).json({
      message: 'AI analysis completed',
      analysis: aiResult,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper: rule-based department fallback
const getDepartmentByCategory = (category) => {
  const map = {
    'Water Supply': 'Water Department',
    Electricity: 'Electricity Department',
    Sanitation: 'Sanitation Department',
    Roads: 'Public Works Department',
    Other: 'General Administration',
  };
  return map[category] || 'General Administration';
};

module.exports = { analyzeComplaint };
