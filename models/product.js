import mongoose from "mongoose";


const productScheama = mongoose.Schema({

 name:{
 type : String ,
 required : true, 
 },

 price: {
   type : Number ,
   required : true ,
   
 },
 productdetails : {
  type : String,
  required : true
  
 }

},{timestamps : true})


const product = mongoose.model("product", productScheama)

export default product