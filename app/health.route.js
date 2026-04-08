const router= require('express').Router()

router.get('/health',()=>{
    console.log("route is working")
})

module.exports=router