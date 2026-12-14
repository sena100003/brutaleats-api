// TODO: write the schema and model for Review.
// See Part 2 (Data models) on the assignment page.
import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
    {
        restaurant: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Restaurant',
            required: true,
        },
        customerName: {
            type: String,
            required: true,
            trim: true,
        },
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
        comment: {
            type: String,
            default: '',
            trim: true,
        },
    },
    {timestamps: true}
);

const Review = mongoose.model('Review', reviewSchema);

export default Review;