const express = require('express');

module.exports = (getModels) => {
  const router = express.Router();

  // Get all courses
  router.get('/', async (req, res) => {
    try {
      const { Course } = getModels();
      const courses = await Course.find({});
      res.json({ success: true, courses });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Failed to fetch courses' });
    }
  });

  return router;
};
