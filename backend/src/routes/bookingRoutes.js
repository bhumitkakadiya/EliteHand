const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const {
    createBooking,
    getMyBookings,
    getWorkerBookings,
    updateBookingStatus
} = require('../controllers/bookingController');

router.post('/', authMiddleware, createBooking);

router.get('/my', authMiddleware, getMyBookings);

router.get('/worker', authMiddleware, getWorkerBookings);

router.put('/:id/status', authMiddleware, updateBookingStatus);

module.exports = router;