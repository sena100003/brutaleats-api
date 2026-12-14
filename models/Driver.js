// TODO: write the schema and model for Driver.
// See Part 2 (Data models) on the assignment page.
import mongoose from "mongoose";

const driverSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        phone: {
            type: String,
            required: true,
            trim: true,
        },
        vehicle: {
            type: String,
            enum: ['motorbike', 'tuktuk', 'car'],
            required: true,
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
    },
    {timestamps: true}
);

const Driver = mongoose.model('Driver', driverSchema);

export default Driver;