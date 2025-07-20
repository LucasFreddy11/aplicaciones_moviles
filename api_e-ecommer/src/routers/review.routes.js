import express from 'express';
import { ReviewCtrl } from '../controllers/review.ctrl.js';

const router = express.Router();

// Routes for review operations
router.get('/reviews', ReviewCtrl.get);                  // Get all reviews
router.get('/reviews/:id', ReviewCtrl.getById);          // Get review by ID
router.post('/reviews', ReviewCtrl.create);              // Create a new review
router.put('/reviews/:id', ReviewCtrl.update);           // Update a review
router.delete('/reviews/:id', ReviewCtrl.delete);        // Delete a review

export default router;
