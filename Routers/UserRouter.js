import express from 'express'
import UserModel from '../Model/User.js'

const router = express.Router();

router.post('/', async(req, res)=>{
    const user = new UserModel(req.body)
    const result = await user.save()
    res.json(user)
})

router.get('/', async(req, res)=>{
    const user = await UserModel.find()
    res.json(user)
})

router.put('/', async(req, res)=>{
    const id = req.params.id;
    const user = await UserModel.updateOne({_id:id}, req.body)
    res.json({user})
})

router.delete('/', async(req, res)=>{
    const id = req.params.id;
    const user = await UserModel.deleteOne({_id:id})
    res.json({user})
})

export default router;