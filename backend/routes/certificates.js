const express = require('express');

module.exports = (getModels) => {
  const router = express.Router();

  // Verify Certificate
  router.get('/verify/:number', async (req, res) => {
    try {
      const { Certificate } = getModels();
      const certificate = await Certificate.findOne({ certificateNumber: req.params.number });

      if (!certificate) {
        return res.status(404).json({ success: false, message: 'Certificate not found. Please verify the code.' });
      }

      res.json({ success: true, certificate });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Verification lookup failed' });
    }
  });

  return router;
};
