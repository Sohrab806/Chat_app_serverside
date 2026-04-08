const mongoose=require('mongoose');
const { type } = require('../validateSchema/validateSchema');

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  avatar:   { type: String, default: null },
  friends: [
  { type: mongoose.Schema.Types.ObjectId, ref: "User" }
],
  status:   { type: String, enum: ["online", "offline", "away"], default: "offline" },
  lastSeen: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports= mongoose.model("User", userSchema);