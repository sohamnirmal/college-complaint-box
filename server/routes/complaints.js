const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');
const { auth, roleGuard } = require('../middleware/auth');

router.use(auth);

// Helper function to format complaints for response
const formatComplaintResponse = (complaints, userId, role) => {
  return complaints.map(c => {
    const doc = c.toObject();
    if (doc.isAnonymous) {
      doc.studentName = 'Anonymous';
      // Only hide studentId from non-authors
      if (doc.studentId && doc.studentId.toString() !== userId) {
        delete doc.studentId;
      }
    }

    // Calculate like/dislike counts and boolean flags for current user
    doc.likesCount = doc.likes.length;
    doc.dislikesCount = doc.dislikes.length;
    doc.hasLiked = doc.likes.some(id => id.toString() === userId);
    doc.hasDisliked = doc.dislikes.some(id => id.toString() === userId);

    // Filter private replies:
    // - HODs see all replies (they need context)
    // - The complaint author sees all replies (including private ones sent to them)
    // - Other students only see public replies
    const isAuthor = doc.studentId && doc.studentId.toString() === userId;
    if (role !== 'hod' && !isAuthor) {
      doc.replies = doc.replies.filter(r => r.isPublic);
    }

    return doc;
  });
};

// =====================================================
// IMPORTANT: Static routes MUST come before /:id routes
// =====================================================

// GET /my-replies (student only)
router.get('/my-replies', roleGuard(['student']), async (req, res) => {
  try {
    const complaints = await Complaint.find({
      studentId: req.user.id,
      'replies.0': { $exists: true }
    }).sort({ createdAt: -1 });

    // Author sees all their own replies (public + private)
    const formatted = complaints.map(c => {
      const doc = c.toObject();
      doc.likesCount = doc.likes.length;
      doc.dislikesCount = doc.dislikes.length;
      doc.hasLiked = doc.likes.some(id => id.toString() === req.user.id);
      doc.hasDisliked = doc.dislikes.some(id => id.toString() === req.user.id);
      return doc;
    });

    res.status(200).json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /department/:dept (used by HOD dashboard)
router.get('/department/:dept', async (req, res) => {
  try {
    const complaints = await Complaint.find({ targetDepartment: req.params.dept }).sort({ createdAt: -1 });
    const formatted = formatComplaintResponse(complaints, req.user.id, req.user.role);
    res.status(200).json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET / (public feed — all complaints)
router.get('/', async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    const formatted = formatComplaintResponse(complaints, req.user.id, req.user.role);
    res.status(200).json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST / (raise a new complaint — student only)
router.post('/', roleGuard(['student']), async (req, res) => {
  try {
    const { targetDepartment, description, isAnonymous } = req.body;

    if (!targetDepartment || !description) {
      return res.status(400).json({ message: 'Department and description are required' });
    }

    const newComplaint = new Complaint({
      studentId: req.user.id,
      studentName: req.user.name,
      targetDepartment,
      description,
      isAnonymous: isAnonymous || false
    });

    await newComplaint.save();
    res.status(201).json(newComplaint);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// PUT /:id/like (toggle like)
router.put('/:id/like', async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    const userId = req.user.id;
    const hasLiked = complaint.likes.some(id => id.toString() === userId);
    const hasDisliked = complaint.dislikes.some(id => id.toString() === userId);

    if (hasLiked) {
      complaint.likes = complaint.likes.filter(id => id.toString() !== userId);
    } else {
      if (hasDisliked) {
        complaint.dislikes = complaint.dislikes.filter(id => id.toString() !== userId);
      }
      complaint.likes.push(userId);
    }

    await complaint.save();
    res.status(200).json({
      likes: complaint.likes,
      dislikes: complaint.dislikes,
      likesCount: complaint.likes.length,
      dislikesCount: complaint.dislikes.length,
      hasLiked: complaint.likes.some(id => id.toString() === userId),
      hasDisliked: complaint.dislikes.some(id => id.toString() === userId)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// PUT /:id/dislike (toggle dislike)
router.put('/:id/dislike', async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    const userId = req.user.id;
    const hasLiked = complaint.likes.some(id => id.toString() === userId);
    const hasDisliked = complaint.dislikes.some(id => id.toString() === userId);

    if (hasDisliked) {
      complaint.dislikes = complaint.dislikes.filter(id => id.toString() !== userId);
    } else {
      if (hasLiked) {
        complaint.likes = complaint.likes.filter(id => id.toString() !== userId);
      }
      complaint.dislikes.push(userId);
    }

    await complaint.save();
    res.status(200).json({
      likes: complaint.likes,
      dislikes: complaint.dislikes,
      likesCount: complaint.likes.length,
      dislikesCount: complaint.dislikes.length,
      hasLiked: complaint.likes.some(id => id.toString() === userId),
      hasDisliked: complaint.dislikes.some(id => id.toString() === userId)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /:id/reply (HOD only)
router.post('/:id/reply', roleGuard(['hod']), async (req, res) => {
  try {
    const { message, isPublic } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Reply message is required' });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    const newReply = {
      hodId: req.user.id,
      hodName: req.user.name,
      message,
      isPublic: isPublic !== undefined ? isPublic : true
    };

    complaint.replies.push(newReply);
    await complaint.save();

    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
