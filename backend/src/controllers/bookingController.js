const Booking = require('../models/Booking');
const Notification = require('../models/Notification');

exports.createBooking = async (req, res) => {
    try {
        const {
            workerId,
            serviceType,
            bookingDate,
            timeSlot,
            address,
            notes,
            price
        } = req.body;

        const booking = await Booking.create({
            userId: req.user._id,
            workerId,
            serviceType,
            bookingDate,
            timeSlot,
            address,
            notes,
            price
        });

        await Notification.create({
            receiverId: workerId,
            message: "New booking request received",
            type: "booking"
        });

        res.status(201).json({
            message: "Booking Created",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            userId: req.user._id
        })
        .populate('workerId', 'name phone serviceType city')
        .sort({ createdAt: -1 });

        res.json(bookings);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.getWorkerBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            workerId: req.user._id
        })
        .populate('userId', 'name phone city')
        .sort({ createdAt: -1 });

        res.json(bookings);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.updateBookingStatus = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        booking.status = req.body.status;

        await booking.save();

        await Notification.create({
            receiverId: booking.userId,
            message: `Your booking is ${booking.status}`,
            type: "status"
        });

        res.json({
            message: "Status Updated",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};