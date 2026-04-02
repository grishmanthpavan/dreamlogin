import mongoose from 'mongoose'

const HouseSchema = new mongoose.Schema({
    name: String,
    Image: String,
    location: String,
    category: String,
    price: String,
    seller: String,
    description: String
})

export default mongoose.model('house', HouseSchema)