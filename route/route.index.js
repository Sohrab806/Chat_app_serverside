const router =require('express').Router()
const auhtroute=require('./auth.route')
const conversationroute=require('./conversation.route')
const userroute=require('./user.route')


router.use('/auth',auhtroute)
router.use('/conversation',conversationroute)
router.use('/user',userroute)


module.exports=router