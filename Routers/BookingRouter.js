import express from 'express'
import Booking from '../Model/Booking.js'

const router = express.Router();

router.post('/', async(req, res)=>{
    const booking  = new Booking(req.body)
    const result = await booking.save()
    res.json({result})
})

router.get('/', async(req, res)=>{
    const bookings = await Booking.find()
    res.json(bookings)
})

router.put('/:id', async(req, res)=>{
    const id = req.params.id;
    const bookings = await Booking.updateOne({_id: id}, req.body)
    res.json(bookings)
})

router.delete('/:id', async(req, res)=>{
    const id = req.params.id;
    const bookings = await Booking.deleteOne({_id: id})
    res.json(bookings)
})

export default router;