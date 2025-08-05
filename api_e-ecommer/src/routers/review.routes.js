import express from 'express';
import { ReviewCtrl } from '../controllers/review.ctrl.js';

const reviewRoutes = express.Router();

// Routes for review operations
reviewRoutes.get('/', ReviewCtrl.getAllReviews);
reviewRoutes.get('/product/:product_id', ReviewCtrl.getReviewsByProductId);
reviewRoutes.get('/', ReviewCtrl.get);                  // Get all reviews
reviewRoutes.get('/:id', ReviewCtrl.getById);          // Get review by ID
reviewRoutes.post('/', ReviewCtrl.create);              // Create a new review
reviewRoutes.put('/:id', ReviewCtrl.update);           // Update a review
reviewRoutes.delete('/:id', ReviewCtrl.delete);        // Delete a review

export default reviewRoutes;
