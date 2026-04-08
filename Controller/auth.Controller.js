const User=require('../model/user')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')


const regsiterController=async(req,res,next)=>{
    try{
      const {name,email,password}=req.body
      let user= await User.findOne({email})
      console.log(user)
      if(user){
       return res.status(400).json({message:"user already exist"})
      }
      const hash= await bcrypt.hash(password,10)
         user=await User.create({name,email,password:hash})
      console.log(user)
      return res.status(201).json({message:"user register successfull",user})
       
    }catch(e){
      next(e)
    }

}

const loginController=async(req,res,next)=>{
    try{
        const{email,password}=req.body
        if(!email || !password){
           return res.status(400).json({message:"Fill up every field"})
        }
        let user= await User.findOne({email})
        if(!user){
           return res.status(401).json({message:"user does not exist"})
        }
       const hash=await bcrypt.compare(password,user.password)  
       
       if(!hash){
         return res.status(401).json({message:"password does not match !!! please try again"})   
       }
       const payload={
        id:user._id,
        name:user.name,
        email:user.email,
       }
       const token= jwt.sign(payload,"secret-key",{expiresIn:"12h"})
       res.status(200).json({message:"login successfull",token , user:payload})
           
    }catch(e){
        next(e)
    }

}



module.exports={regsiterController,loginController}