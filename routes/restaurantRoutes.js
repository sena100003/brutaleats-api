// TODO: create the router. See Part 4, endpoints 1-5.
import express from 'express';
import { getRestaurants } from '../controllers/restaurantController.js';

const router = express.Router();

// GET /api/restaurants
router.get('/', getRestaurants);

export default router;