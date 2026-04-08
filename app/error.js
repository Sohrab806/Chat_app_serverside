const errorNotFound=(_req,_res,next)=>{
  const error=new Error("Server side error")
  error.status=400
  next(error) 

}

const errorHandler=(err,_req,res,next)=>{
    if(err.status){
      return  res.status(err.status).json({
        success:false,
        message:err.message,
        })
    }

      res.status(500).json({
    success:false,
    message:"Internal server error"
  })

}

module.exports={errorHandler,errorNotFound}