const express = require('express');
const { protect } = require('../middleware/auth');

module.exports = (getModels) => {
  const router = express.Router();

  // Create rack booking
  router.post('/', protect, async (req, res) => {
    try {
      const { rackType, date, slot, cost } = req.body;
      const { Booking } = getModels();

      if (!rackType || !date || !slot || !cost) {
        return res.status(400).json({ success: false, message: 'Please provide all booking fields' });
      }

      // Check if slot already booked
      const existingBooking = await Booking.findOne({ rackType, date, slot });
      if (existingBooking) {
        return res.status(400).json({ success: false, message: 'This slot is already booked. Please choose another time or rack.' });
      }

      const booking = await Booking.create({
        userId: req.user.id,
        userName: req.user.name,
        rackType,
        date,
        slot,
        cost,
        status: 'Confirmed'
      });

      res.status(201).json({ success: true, booking });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Booking failed' });
    }
  });

  // Get active user's bookings
  router.get('/my-bookings', protect, async (req, res) => {
    try {
      const { Booking } = getModels();
      const bookings = await Booking.find({ userId: req.user.id });
      res.json({ success: true, bookings });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Failed to fetch user bookings' });
    }
  });

  return router;
};
