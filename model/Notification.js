const mongoose=require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type:      { type: String, enum: ["message", "friend_request", "mention"], required: true },
  from:      { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  reference: { type: mongoose.Schema.Types.ObjectId },  // message or conversation id
  isRead:    { type: Boolean, default: false },
}, { timestamps: true });

module.exports=mongoose.model("Notification", notificationSchema);
