const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { protect } = require('../middleware/auth');

module.exports = (getModels) => {
  const router = express.Router();

  // Register User
  router.post('/register', async (req, res) => {
    try {
      const { name, email, password } = req.body;
      const { User } = getModels();

      if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'Please provide all fields' });
      }

      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(400).json({ success: false, message: 'User already exists' });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      // Create user
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        enrolledCourses: ["BIG-IP F5 LTM"], // Seed them with a default course
        certificateCode: null,
        role: 'student'
      });

      // Sign JWT
      const token = jwt.sign(
        { id: user._id || user.id, email: user.email, name: user.name, role: user.role },
        process.env.JWT_SECRET || 'secret123',
        { expiresIn: '30d' }
      );

      res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id || user.id,
          name: user.name,
          email: user.email,
          enrolledCourses: user.enrolledCourses,
          certificateCode: user.certificateCode,
          role: user.role
        }
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Registration failed' });
    }
  });

  // Login User
  router.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      const { User } = getModels();

      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Please enter email and password' });
      }

      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ success: false, message: 'Invalid credentials' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ success: false, message: 'Invalid credentials' });
      }

      // Sign JWT
      const token = jwt.sign(
        { id: user._id || user.id, email: user.email, name: user.name, role: user.role },
        process.env.JWT_SECRET || 'secret123',
        { expiresIn: '30d' }
      );

      res.json({
        success: true,
        token,
        user: {
          id: user._id || user.id,
          name: user.name,
          email: user.email,
          enrolledCourses: user.enrolledCourses,
          certificateCode: user.certificateCode,
          role: user.role
        }
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Login failed' });
    }
  });

  // Get user profile (JWT protected)
  router.get('/profile', protect, async (req, res) => {
    try {
      const { User } = getModels();
      const user = await User.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      res.json({
        success: true,
        user: {
          id: user._id || user.id,
          name: user.name,
          email: user.email,
          enrolledCourses: user.enrolledCourses,
          certificateCode: user.certificateCode,
          role: user.role
        }
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Error retrieving profile' });
    }
  });

  return router;
};
