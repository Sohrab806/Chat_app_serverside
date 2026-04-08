const mongoose=require('mongoose')

const conectdb=async(str)=>{
    try{
        await mongoose.connect(str,{serverSelectionTimeoutMS:10000})
    }catch(error){
        console.log(error)
    }
   

}

module.exports=conectdb