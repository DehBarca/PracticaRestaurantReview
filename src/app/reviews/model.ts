import { model, Schema, SchemaTypes } from "mongoose";

const reviewSchema = new Schema({
    userId: {
        type: SchemaTypes.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },
    restaurantId: {
        type: SchemaTypes.ObjectId,
        ref: "Restaurant",
        required: true,
    },
    reviewText: {
        type: SchemaTypes.String,
        required: true
    },
    rate: {
        type: SchemaTypes.Number,
        required: true,
        enum: [1, 2, 3, 4, 5]

    }

},{timestamps: true});

const Review = model('Review', reviewSchema);
export default Review;