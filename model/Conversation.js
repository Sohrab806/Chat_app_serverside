const mongoose=require('mongoose');
const conversationSchema = new mongoose.Schema({
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }],
  lastMessage:  { type: mongoose.Schema.Types.ObjectId, ref: "Message", default: null },
  isGroup:      { type: Boolean, default: false },
  groupName:    { type: String, default: null },   // only if isGroup: true
  groupAvatar:  { type: String, default: null },   // only if isGroup: true
  groupAdmin:   { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
}, { timestamps: true });

module.exports= mongoose.model("Conversation", conversationSchema);