import Address from "../models/address.js"

// read an address || get all address
 
export const readAddress = async (req ,res)=>{
  try{
    const useraddresses = await Address.find()
    if(useraddresses){
     return res.status(200).json(useraddresses)
    }

  }catch{
  return res.status(500).json({message : "internal server error"})
  }


}

// creat || add a address
export const creatAddress = async (req , res)=>{
    try{
        const {name , place , country , age , pin ,userId} = req.body
        if (!name || !place){
            return res.status(400).json({message : "input fields must requires"})
        }
        const  newaddress = await Address.create({
         user : userId ,
         name,
         place,
         age,
         pin,
         country
        }) 
        // await newaddress.save()
        if(newaddress){
            return res.status(200).json({messege : " new address stored"})
        }

    }catch(err){
    res.status(500).json({error : "internal server error",err})
    }
}

// update all address

export const updateAddress = async (req, res)=>{

  try{
     const {name , place , age , country , pin} = req.body
   const update = await Address.findByIdAndUpdate(
    req.params.id,
    {name , place , age , pin , country},
    {new : true},
   )

   if(!update){
    return res.status(400).json({messege : "updation not completed"})
   }

   return res.json(update)

  }catch(err){
  return res.status(500).json({error : "internal server error "})
  }
  
}

// partial update 


export const patchAddress = async (req , res)=>{
 try{
  const patch = await Address.findByIdAndUpdate(
   req.params.id,
   req.body,
   {new : true}
  ) 

if(!patch){
  return res.status(400).json({messege : "patch is not work"})
}

return res.json(patch)

 }catch(err){
 return res.status(500).json({error : "internal server error" , err})
 }
}


export const deleteAddress = async (req , res)=>{
 try{

  const clear = await Address.findByIdAndDelete(
   req.params.id,
   req.body
  )
  if(!clear){
    return res.status(400).json({msg : "deletation not found"})
  }
  return res.status(200).json(clear)
  
 }catch(err){
 return res.status(500).json({error : "internal server error" , err})
 }
 
}
