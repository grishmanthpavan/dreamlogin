import express from 'express'
import Reviews from '../Model/Reviews.js'

const router = express.Router();

router.post('/', async(req, res)=>{
    const reviews = new Reviews(req.body)
    const result = await reviews.save()
    res.json({result})
})


router.get('/:id', async(req, res)=>{
    const reviews = await Reviews.findById({productId: req.params.id})
    res.json(reviews)
})


router.get('/', async(req, res)=>{
    const reviews = await Reviews.find()
    res.json(reviews)
})

router.put('/:id', async(req, res)=>{
    const id = req.params.id;
    const reviews = await Reviews.updateOne({_id: id}, req.body)
    res.json(reviews)
})
router.delete('/:id', async(req, res)=>{
    const id = req.params.id;
    const reviews = await Reviews.deleteOne({_id: id})
    res.json(reviews)
})

export default router;