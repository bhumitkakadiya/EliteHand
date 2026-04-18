const User = require('../models/User');

exports.getWorkers = async (req, res) => {
    try {
        const { serviceType, city } = req.query;

        let filter = {
            role: 'worker',
            availability: true
        };

        if (serviceType) filter.serviceType = serviceType;
        if (city) filter.city = city;

        const workers = await User.find(filter)
            .select('-password')
            .sort({ rating: -1 });

        res.json(workers);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getSingleWorker = async (req, res) => {
    try {
        const worker = await User.findOne({
            _id: req.params.id,
            role: 'worker'
        }).select('-password');

        if (!worker) {
            return res.status(404).json({
                message: "Worker not found"
            });
        }

        res.json(worker);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.updateWorkerProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user || user.role !== 'worker') {
            return res.status(403).json({
                message: "Only workers allowed"
            });
        }

        user.serviceType = req.body.serviceType || user.serviceType;
        user.experience = req.body.experience || user.experience;
        user.pricePerHour = req.body.pricePerHour || user.pricePerHour;
        user.city = req.body.city || user.city;
        user.address = req.body.address || user.address;
        user.description = req.body.description || user.description;
        user.phone = req.body.phone || user.phone;

        await user.save();

        res.json({
            message: "Profile Updated",
            user
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.toggleAvailability = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user || user.role !== 'worker') {
            return res.status(403).json({
                message: "Only workers allowed"
            });
        }

        user.availability = !user.availability;

        await user.save();

        res.json({
            message: "Availability Updated",
            availability: user.availability
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};