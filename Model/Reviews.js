import mongoose from 'mongoose'

const ReviewsSchema = new mongoose.Schema({
    houseId: {type: mongoose.Schema.Types.ObjectId, ref: "House", required: true},
    name: String,
    email: String,
    rating: Number,
    review: String
})

export default mongoose.model('reviews', ReviewsSchema)