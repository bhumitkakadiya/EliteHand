const Review = require('../models/Review');
const User = require('../models/User');

exports.addReview = async (req, res) => {
    try {
        const { workerId, rating, comment } = req.body;

        const alreadyReviewed = await Review.findOne({
            userId: req.user._id,
            workerId
        });

        if (alreadyReviewed) {
            return res.status(400).json({
                message: "You already reviewed this worker"
            });
        }

        await Review.create({
            userId: req.user._id,
            workerId,
            rating,
            comment
        });

        const reviews = await Review.find({ workerId });

        const totalReviews = reviews.length;

        const avgRating =
            reviews.reduce((sum, item) => sum + item.rating, 0) /
            totalReviews;

        await User.findByIdAndUpdate(workerId, {
            rating: avgRating,
            totalReviews
        });

        res.status(201).json({
            message: "Review Added"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


exports.getWorkerReviews = async (req, res) => {
    try {
        const reviews = await Review.find({
            workerId: req.params.workerId
        })
        .populate('userId', 'name')
        .sort({ createdAt: -1 });

        res.json(reviews);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};