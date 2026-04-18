// src/routes/workerRoutes.js
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const {
    getWorkers,
    getSingleWorker,
    updateWorkerProfile,
    toggleAvailability
} = require('../controllers/workerController');

router.get('/', getWorkers);
router.get('/:id', getSingleWorker);

router.put('/profile/update', authMiddleware, updateWorkerProfile);
router.put('/availability/toggle', authMiddleware, toggleAvailability);

module.exports = router;