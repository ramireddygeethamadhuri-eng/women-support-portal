
const express = require('express');
const router = express.Router();

const Resource = require('../models/Resource');
const verifyToken = require('../middleware/authMiddleware');

// Get all resources (Public)
router.get('/', async (req, res) => {
    try {
        const resources = await Resource.find();
        res.json(resources);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add resource (Admin only)
router.post('/', verifyToken, async (req, res) => {
    try {
        const resource = new Resource(req.body);
        await resource.save();

        res.status(201).json(resource);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update resource (Admin only)
router.put('/:id', verifyToken, async (req, res) => {
    try {
        const resource = await Resource.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!resource) {
            return res.status(404).json({
                message: 'Resource not found'
            });
        }

        res.json(resource);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete resource (Admin only)
router.delete('/:id', verifyToken, async (req, res) => {
    try {
        const resource = await Resource.findByIdAndDelete(req.params.id);

        if (!resource) {
            return res.status(404).json({
                message: 'Resource not found'
            });
        }

        res.json({
            message: 'Resource deleted successfully'
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
