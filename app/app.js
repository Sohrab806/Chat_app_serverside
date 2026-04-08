require('dotenv').config()
const express=require('express')
const app=express()
const middleware=require('./middleware')
const {errorHandler,errorNotFound}=require('./error')
const routes=require('../route/route.index')
const healthroute=require('./health.route')
app.use(middleware)
app.use(healthroute)
app.use(routes)








app.use(errorNotFound)
app.use(errorHandler)
module.exports=app