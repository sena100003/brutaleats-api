// TODO: write the controller functions. See Part 4, endpoints 1-5.
import Restaurant from '../models/Restaurant.js';

export const getRestaurants = async (req, res, next) => {
  try {
    const restaurants = await Restaurant.find();

    res.status(200).json({
      success: true,
      data: restaurants,
    });
  } catch (error) {
    next(error);
  }
};