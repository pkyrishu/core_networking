const express = require('express');

module.exports = (getModels) => {
  const router = express.Router();

  // Create contact submission
  router.post('/', async (req, res) => {
    try {
      const { name, email, phone, courseInterest, message } = req.body;
      const { ContactMessage } = getModels();

      if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'Name, email, and message are required' });
      }

      const contactMsg = await ContactMessage.create({
        name,
        email,
        phone: phone || '',
        courseInterest: courseInterest || 'General Inquiry',
        message
      });

      res.status(201).json({
        success: true,
        message: 'Your inquiry has been submitted successfully. A representative will contact you shortly.',
        data: contactMsg
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Failed to submit contact message' });
    }
  });

  return router;
};
