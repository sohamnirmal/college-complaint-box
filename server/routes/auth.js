const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, department: user.department, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// POST /register
router.post('/register', async (req, res) => {
  try {
    const { role, name, uniqueId, password, department, securityQuestion, securityAnswer } = req.body;

    if (!role || !name || !uniqueId || !password || !department || !securityQuestion || !securityAnswer) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (role === 'hod') {
      const phoneRegex = /^\d{10,}$/;
      if (!phoneRegex.test(uniqueId)) {
        return res.status(400).json({ message: 'HOD uniqueId must be a valid phone number (at least 10 digits)' });
      }
    }

    const existingUser = await User.findOne({ uniqueId });
    if (existingUser) {
      return res.status(400).json({ message: 'Unique ID already taken' });
    }

    const newUser = new User({
      role, name, uniqueId, password, department, securityQuestion, securityAnswer
    });

    await newUser.save();

    const token = generateToken(newUser);
    res.status(201).json({ token, user: { id: newUser._id, role: newUser.role, department: newUser.department, name: newUser.name } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /login
router.post('/login', async (req, res) => {
  try {
    const { uniqueId, password } = req.body;

    if (!uniqueId || !password) {
      return res.status(400).json({ message: 'Unique ID and password are required' });
    }

    const user = await User.findOne({ uniqueId });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user);
    res.status(200).json({ token, user: { id: user._id, role: user.role, department: user.department, name: user.name } });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /security-question/:uniqueId
router.get('/security-question/:uniqueId', async (req, res) => {
  try {
    const user = await User.findOne({ uniqueId: req.params.uniqueId });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ securityQuestion: user.securityQuestion });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /forgot-password
router.post('/forgot-password', async (req, res) => {
  try {
    const { uniqueId, securityAnswer, newPassword } = req.body;

    if (!uniqueId || !securityAnswer || !newPassword) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await User.findOne({ uniqueId });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(securityAnswer, user.securityAnswer);
    if (!isMatch) {
      return res.status(400).json({ message: 'Incorrect security answer' });
    }

    user.password = newPassword;
    await user.save();

    res.status(200).json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
