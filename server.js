const http=require('http')
const app=require('./app/app')
const connectdb=require('./db/db')
const {Server}=require('socket.io')
const server=http.createServer(app)


const io= new Server(server, {
    cors:{
        origin:"http://localhost:5173",
        credentials: true
    }
});

require('./scoket')(io)

const PORT=process.env.PORT || 3100
const URL=process.env.URL


connectdb(URL).then(()=>{

    server.listen(PORT,()=>{
        console.log(`Server is running on port : ${PORT}`)
    })
}).catch((e)=>{
    console.log(e)
    process.exit(1)
})
 


