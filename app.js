import connectDB from "./db.js";
import express from 'express';
import House from "./Model/House.js";
import UserModel from "./Model/User.js";
import Reviews from "./Model/Reviews.js";
import Booking from "./Model/Booking.js";
import HouseRouter from './Routers/HouseRouter.js';
import UserRouter from './Routers/UserRouter.js';
import ReviewsRouter from './Routers/ReviewsRouter.js';
import BookingRouter from './Routers/BookingRouter.js'
import cors from "cors";
import jwt from 'jsonwebtoken';

connectDB();
const app = express();
app.use(express.json());
app.use(cors());
app.use('/house', HouseRouter)
app.use('/user', UserRouter)
app.use('/reviews', ReviewsRouter)
app.use('/booking', BookingRouter)

//--sign-up -- uers register

app.post('/register', async(req, res)=>{
    try{
      const {name, email, password, cpassword} = req.body

      let exist = await UserModel.findOne({email: email})
      if(exist){
      return  res.status(400).json({message: "email already exist"});
      }
      if(password !== cpassword){
        return res.status(400).json({message:"password and confirm password are not match"})
      }
      const user = new UserModel(req.body);
      const result = await user.save()
      res.json({result});
    } catch(err){
        res.status(400).json({message: err.message});
    }
});

//login
app.post('/login', async(req, res)=>{
    const{email, password} = req.body
    const user = await UserModel.findOne({email: email})
    if(!user){
        return res.status(400).json({message: "user not found"})
    }
    if(user.password !== password){
        return res.status(400).json({message: "password not matched"})
    }
    const payload = {
        id: user._id
    }
    
    //create a token
    const token = jwt.sign(payload, 'jsonSecret', {expiresIn: '1hr'})
    res.send({token})
})

const auth = (req, res, next) =>{
    const token = req.header("x-auth-token");
    if(!token)
     return   res.status(401).json({message:"Access denied. No token Provided."})
    const decoded = jwt.verify(token, 'jsonSecret')
    req.user = decoded;
    next()
}

//jwt verify
app.get('/dashboard',auth,  async(req, res)=>{
    const exist = await UserModel.findOne({_id: req.user.id})
    if(!exist){
        return res.status(401).json({message: "User not found"})
    }
    else{
        res.send(exist)
    }
})

app.listen(5000, ()=> console.log('API Started'))