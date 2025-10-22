import mongoose  from "mongoose";

const addresSchema = mongoose.Schema({

 user : {
    type : mongoose.Schema.Types.ObjectId , 
    ref : "user" , 
    required : true
 },  
  
 name :{
  type : String,
  required : true
 } ,
 
 place : {
  type : String,
  required : true
},

age : {
    type : Number,
    required : true
},

country : {
 type : String,
required : true
},

pin : {
    type : Number,
    required : true
}

},{timestamps : true})

const address = mongoose.model("address" , addresSchema)

export default address