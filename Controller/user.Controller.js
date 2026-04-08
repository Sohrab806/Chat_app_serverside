const User = require('../model/user');

const userFriendsController = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId)
      .populate("friends", "name email avatar status");

    if (!user) {
      return res.status(404).json({ message: "User does not exist" });
    }

    res.status(200).json({
      message: "Friends fetched successfully",
      friends: user.friends
    });

  } catch (err) {
    next(err);
  }
};

const getAlluserController = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const users = await User.find({
      _id: { $ne: userId } 
    }).select("name email avatar status");

    res.status(200).json({
      message: "Users fetched successfully",
      users
    });

  } catch (err) {
    next(err);
  }
};
const getuserbyid=async(req,res)=>{
    try{
        const user=await User.findById(req.params.id).select('-password')
        res.status(200).json({success:true, user})
    }catch(error){
        res.status(500).json({success:false,message:error.message})
    }
}


module.exports = {userFriendsController,getAlluserController,getuserbyid};