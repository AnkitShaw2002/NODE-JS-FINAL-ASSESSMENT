const userModel = require("../model/userModel");
const fs = require("fs");
const path = require("path");

class userController {
  async getProfile(req, res) {
    try {
      const user = await userModel.findById(req.user.id).select(
        "-password -verificationToken"
      );

      if (!user) {
        return res.status(404).json({
          status: false,
          message: "User not found",
        });
      }

      return res.status(200).json({
        status: true,
        message: "Profile fetched successfully",
        data: user,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
      });
    }
  };


  async editProfile(req, res) {
  try {
    const userId = req.user.id || req.user._id; 
    const { name, bio } = req.body;

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ 
        status: false, 
        message: "User not found" 
      });
    }

   
    const updateData = {
      name: name || user.name,
      bio: bio || user.bio
    };

   
    if (req.file) {
      if (user.profileImage && user.profileImage.url && !user.profileImage.url.includes('static.vecteezy.com')) {
        
        if (user.profileImage.public_id) {
          const oldFileName = user.profileImage.public_id;
          const oldPath = path.join(__dirname, '..', '..','uploads', 'profiles', oldFileName);

          
          if (fs.existsSync(oldPath)) {
            fs.unlinkSync(oldPath);
          }
        }
      }

     
      updateData.profileImage = {
        url: `/uploads/profiles/${req.file.filename}`,
        public_id: req.file.filename 
      };
    }

    
    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select("-password -verificationToken -secretKey -refreshToken");

    return res.status(200).json({
      status: true,
      message: "Profile updated successfully",
      user: updatedUser
    });

  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
}
}

module.exports = new userController();
