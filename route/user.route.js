const router=require('express').Router()
const{userFriendsController,getAlluserController,getuserbyid}=require('../Controller/user.Controller')
const middleware=require('../middleware/middleware')
router.get('/friends',middleware,userFriendsController)
router.get('/alluser',middleware,getAlluserController)
router.get('/getuser/:id',middleware,getuserbyid)

module.exports=router