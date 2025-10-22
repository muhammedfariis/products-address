import mongoose from "mongoose";

const connectDB = async()=>{
 mongoose.connect(process.env.MONGO_URL)
.then(()=>{
 console.log("DB🍃");

})
.catch(()=>{
    console.log("DB.failed");
})

}

export default connectDB