const Complaint = require('../models/Complaint');

// @desc   Add a new complaint
// @route  POST /api/complaints
const addComplaint = async (req, res) => {
  const { name, email, title, description, category, location } = req.body;

  try {
    // Validation
    if (!name || !email || !title || !description || !category || !location) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    const complaint = await Complaint.create({
      name,
      email,
      title,
      description,
      category,
      location,
    });

    res.status(201).json({
      message: 'Complaint stored successfully',
      complaint,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get all complaints
// @route  GET /api/complaints
const getAllComplaints = async (req, res) => {
  try {
    const { category, status } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (status) filter.status = status;

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ count: complaints.length, complaints });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get complaint by ID
// @route  GET /api/complaints/:id
const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }
    res.status(200).json({ complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Update complaint status
// @route  PUT /api/complaints/:id
const updateComplaintStatus = async (req, res) => {
  const { status } = req.body;

  try {
    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    const validStatuses = ['Pending', 'In Progress', 'Resolved', 'Rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
      });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.status(200).json({ message: 'Updated status shown', complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Delete a complaint
// @route  DELETE /api/complaints/:id
const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }
    res.status(200).json({ message: 'Complaint removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Search complaints by location
// @route  GET /api/complaints/search?location=Ghaziabad
const searchByLocation = async (req, res) => {
  const { location } = req.query;

  try {
    if (!location) {
      return res.status(400).json({ message: 'Location query parameter is required' });
    }

    const complaints = await Complaint.find({
      location: { $regex: location, $options: 'i' },
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: 'Matching complaints displayed',
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaintStatus,
  deleteComplaint,
  searchByLocation,
};
