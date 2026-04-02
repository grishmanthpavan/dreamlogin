import express from 'express'
import House from '../Model/House.js'

const router = express.Router();

//create house
router.post('/', async(req, res)=>{
    const house = new House(req.body)
    const result = await house.save()
    res.json({result})
})

// get houses
router.get('/', async(req, res)=>{
    const houses = await House.find();
    res.json(houses)
})

//get houseDetails by id
router.get('/:id', async(req, res)=>{
    const house = await House.findById(req.params.id)
    res.json(house)
})

// update houses
router.put('/:id', async(req, res)=>{
    const id = req.params.id;
    const houses = await House.updateOne({_id: id}, req.body)
    res.json(houses)
})

//delete houses
router.delete('/:id', async(req, res)=>{
    const id = req.params.id;
    const houses = await House.deleteOne({_id: id})
    res.json(houses)
})

export default router;