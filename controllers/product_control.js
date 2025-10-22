import Products from "../models/product.js"

// geting all products 


export const getproduct  = async (req ,res)=>{
  try{
   const products = await Products.find()
   if(products){
    return res.status(200).json(products)
   }
  }catch(err){
   return res.status(500).json({error : "internal server error",err})
  }
}


// creat products 

export const creatProduct = async (req,res)=>{

 try{

    const { name , price ,  productdetails} = req.body

    const product = Products.create({
     name,
     price,
     productdetails
    }) 

    if(product){
        return res.status(200).json(product)
    }


 }catch(err){
 return res.status(500).json({error : "internal server error",err})
 }

}


// update the products 


export const updateProduct  = async (req,res)=>{

  try{
    const updating = await Products.findByIdAndUpdate(
      req.params.id,
      req.body ,
      {new : true} , 
    )
    if(!updating){
      return res.status(400).json({messege : "updating not completed"})
    }
   return res.json(updating)
  }catch(err){
  return res.status(500).json({error : "internal server error" , err})
  }
}

// partial update 


export const partialUpdate = async (req , res)=>{
  try{
     const patch = await Products.findByIdAndUpdate(
       req.params.id,
       req.body,
       {new : true} ,
     )
     if(!patch){
      return res.status(400).json({error : "partial update is not finished"})
     }
     return res.status(200).json(patch)

  }catch(err){
  return res.status(500).json({error : "internal server error" ,err})
  }

}

// delete a product 


export const deleteProduct = async (req ,res)=>{
  try{

  const clearField = await Products.findByIdAndDelete(
   req.params.id,
   req.body
  )
  if(clearField){
    return res.status(200).json(clearField)
  }

  }catch(err){
   return res.status(500).json({error : "internal server error"})
  }

}