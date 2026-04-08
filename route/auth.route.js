const validate = require('../middleware/validate')
const {regsiterController,loginController}=require('../Controller/auth.Controller')
const registerValidate=require('../validateSchema/validateSchema')

const router =require('express').Router()

router.post('/register',validate(registerValidate),regsiterController)
router.post('/login',loginController)


module.exports=router