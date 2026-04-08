const Conversation=require('../model/Conversation')
const Message=require('../model/Message')

const allUserConversation=async(req,res)=>{
    try {
    const conversations = await Conversation.find({
      participants: req.params.userId,
    })
      .populate("participants", "name avatar status")
      .populate("lastMessage", "message createdAt")
      .sort({ updatedAt: -1 });

    res.json(conversations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
const allMessagesInConvo=async(req,res)=>{
     try {
    const messages = await Message.find({
      conversationId: req.params.convoId,
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports={allMessagesInConvo, allUserConversation}