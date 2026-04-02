import mongoose from 'mongoose'
const url = "mongodb+srv://grishmanthpavanbadam:A4St7hq2RSovRISh@sample.exwxwcc.mongodb.net/dreamhome?retryWrites=true&w=majority&appName=sample"

const connectDB = ()=>{
    return mongoose.connect(url)
    .then(()=>{
        console.log("Connected to mongodb...");
    })
    .catch((err)=>{
        console.log(err.message);
        
    })
}
export default connectDB;