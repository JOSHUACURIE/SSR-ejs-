const mongoose=require('mongoose');


// mongoose.connect('mongodb://localhost:27017/LeraChat').then(() => console.log('MongoDB connected successfully'))
//   .catch(err => console.log(err));
const connectDB=async()=>{
    try{
        await mongoose.connect('mongodb://localhost:27017/LeraChat')
        console.log("MongoDB connected successfully");
    } catch(err){
        console.error(err);
        res.status(500).send("Failed to connect");
    }
}

module.exports=connectDB;