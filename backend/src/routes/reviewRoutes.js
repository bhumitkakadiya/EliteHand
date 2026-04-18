const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const {
    addReview,
    getWorkerReviews
} = require('../controllers/reviewController');

router.post('/', authMiddleware, addReview);
router.get('/:workerId', getWorkerReviews);

module.exports = router;