import Notification from '../models/notification.model.js';

export const getUserNotifications = async (req , res ) =>{
  try {
    const notifications = await Notification.find({ recipient: req.user._id}).sort({createdAt: -1})
    .populate("relatedUser","fullName userName profilePicture")
    .populate("relatedPost", "content image");

    res.status(200).json(notifications);
  } catch (error) {
    console.error("Error in getUserNotifications controller:",error);
    res.status(500).json({message: "Internal server error"});
  }
};

export const markNotificationAsRead = async (req,res) =>{
  const notificationId = req.params.id; // Fixed variable naming
  try {
    const notification = await Notification.findOneAndUpdate(
      {_id: notificationId, recipient: req.user._id},
      { read: true},
      {new: true}
    );
    if (!notification) {
      return res.status(404).json({message: "Notification not found"});
    }
    res.json(notification);

  } catch (error) {
    console.error("Error in markNotificationAsRead controller:", error);
    res.status(500).json({
      message: "Internal SERVER error"
    });
  }
};

export const deleteNotification = async (req,res) =>{ // Renamed function
  const notificationId = req.params.id;
  try {
    const notification = await Notification.findOneAndDelete({
      _id: notificationId,
      recipient: req.user._id,
    });
    if (!notification) {
      return res.status(404).json({message: "Notification not found"});
    }
    res.json({message: "Notification deleted successfully"});

  } catch (error) {
    res.status(500).json({
      message: "Internal SERVER error"
    });
  }
};
