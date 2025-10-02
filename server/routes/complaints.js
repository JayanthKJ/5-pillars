const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const Complaint = require('../models/Complaint');
const User = require('../models/User');
const Notification = require('../models/Notification');
const auth = require('../middleware/auth');

// 🔗 Import blockchain bridge
const { registerCaseOnBlockchain } = require('../blockchain/caseRegistry');

// Test endpoint (no auth required)
router.get('/test', (req, res) => {
  res.json({ msg: 'Complaints route is working' });
});

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = 'uploads/complaints/';
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) cb(null, true);
    else cb(new Error('Only images and documents are allowed'));
  }
});

// @route   POST /api/complaints/simple
// @desc    Register a simple complaint (ES6 style converted to CommonJS)
// @access  Public (for testing) or Private (add auth middleware if needed)
router.post('/simple', async (req, res) => {
  try {
    const { userID, description, evidence } = req.body;

    // 1️⃣ Save to MongoDB
    const newComplaint = new Complaint({
      userID,
      description,
      evidence,
    });
    const savedComplaint = await newComplaint.save();

    // 2️⃣ Save to Blockchain
    const caseKey = await registerCaseOnBlockchain(savedComplaint._id.toString(), userID);

    res.status(201).json({
      message: "Complaint registered successfully",
      complaintID: savedComplaint._id,
      blockchainKey: caseKey,
    });
  } catch (error) {
    console.error("Error registering complaint:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// @route   POST /api/complaints
// @desc    Register a new complaint
// @access  Private (Citizen)
router.post('/', auth, upload.array('evidence', 5), async (req, res) => {
  try {
    const { complaintType, description, location, incidentDate, priority = 'medium' } = req.body;

    if (!complaintType) return res.status(400).json({ msg: 'Complaint type is required' });
    if (!description || description.length < 10) return res.status(400).json({ msg: 'Description must be at least 10 characters' });
    if (!location) return res.status(400).json({ msg: 'Location is required' });
    if (!incidentDate) return res.status(400).json({ msg: 'Incident date is required' });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });
    if (user.role !== 'citizen') return res.status(403).json({ msg: 'Only citizens can file complaints' });

    // Evidence
    const evidence = req.files ? req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      path: file.path
    })) : [];

    const formattedIncidentDate = new Date(incidentDate);
    if (isNaN(formattedIncidentDate.getTime())) {
      return res.status(400).json({ msg: 'Invalid incident date format' });
    }

    // Save complaint to DB first
    const complaint = new Complaint({
      citizenId: req.user.id,
      citizenName: user.name,
      citizenEmail: user.email,
      citizenPhone: user.phone,
      complaintType,
      description,
      location,
      incidentDate: formattedIncidentDate,
      evidence,
      priority
    });

    await complaint.save();

    // 🔗 Register complaint on blockchain
    try {
      const caseKey = await registerCaseOnBlockchain(complaint._id.toString(), user._id.toString());
      complaint.blockchainRef = caseKey; // Add blockchain reference to DB
      await complaint.save();
      console.log(`Complaint ${complaint._id} logged on blockchain with key ${caseKey}`);
    } catch (bcError) {
      console.error('Blockchain logging failed:', bcError);
      // ⚠️ Important: Do NOT fail DB save just because blockchain failed
    }

    // Create notification for police
    try {
      const policeUsers = await User.find({ role: 'police' });
      if (policeUsers.length > 0) {
        const notifications = policeUsers.map(police => new Notification({
          recipientId: police._id,
          recipientRole: 'police',
          type: 'complaint_registered',
          title: 'New Complaint Registered',
          message: `A new ${complaintType} complaint has been registered by ${user.name}`,
          relatedId: complaint._id,
          relatedType: 'complaint',
          priority: priority === 'urgent' ? 'urgent' : 'high'
        }));
        await Notification.insertMany(notifications);
      }
    } catch (notificationError) {
      console.error('Error creating notifications:', notificationError);
    }

    // Emit socket event
    try {
      req.app.get('io').emit('newComplaint', {
        complaintId: complaint._id,
        citizenName: user.name,
        complaintType,
        priority,
        timestamp: new Date()
      });
    } catch (socketError) {
      console.error('Error emitting real-time notification:', socketError);
    }

    res.status(201).json({
      msg: 'Complaint registered successfully',
      complaint: {
        id: complaint._id,
        blockchainRef: complaint.blockchainRef || null, // Include blockchain key
        complaintType: complaint.complaintType,
        status: complaint.status,
        createdAt: complaint.createdAt
      }
    });

  } catch (error) {
    console.error('Error registering complaint:', error);
    res.status(500).json({ msg: 'Server error', error: error.message });
  }
});

module.exports = router;