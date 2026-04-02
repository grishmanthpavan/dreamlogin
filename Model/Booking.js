import mongoose from 'mongoose'

const BookingSchema = new mongoose.Schema({
    houseId:{type: mongoose.Schema.Types.ObjectId, ref:"House", required: true},
    name: String,
    email: String,
    mobile: Number,
    address: String,
    state: String,
    status: String
})

export default mongoose.model('booking', BookingSchema)