const users =new Map()
const Message=require('../model/Message')
const Conversation =require('../model/Conversation')
module.exports=(io)=>{
    io.on('connection', (socket)=>{
        console.log('User connected:' , socket.id);

        socket.on('join', ({ userId }) => {
            users.set(socket.id, userId);

            // join personal room
            socket.join(userId);
            console.log(`User ${userId} joined`);
        });

        socket.on('send_message',async ({ 
          senderId, receiverId, message , conversationId}) => {

            try{
if (!conversationId) {
    let existingConvo = await Conversation.findOne({
        isGroup: false,
        participants: { $all: [senderId, receiverId] }
    });
if (existingConvo) {
        conversationId = existingConvo._id;
}else{

  const newConvo = new Conversation({
            participants: [senderId, receiverId],
        });
        const savedConvo = await newConvo.save();
        conversationId = savedConvo._id;
}
  }
            
        console.log(`Message from ${senderId} to ${receiverId}: ${message}`);

        const newMessage = await Message.create({
          conversationId,
          senderId,
          message,
          type: "text",
        });

         await Conversation.findByIdAndUpdate(conversationId, {
          lastMessage: newMessage._id,
        });

          const payload = {
          _id: newMessage._id,
          senderId,
          message,
          conversationId,
          createdAt: newMessage.createdAt,
        };
          
      // send message to receiver
        io.to(receiverId).emit('receive_message', payload);
        


      // optional: send back to sender so they see their message instantly
            }catch(err){
              console.log("meesage saver error. err.message")
            }
     });

     socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
      users.delete(socket.id);
    });


    })
    
}