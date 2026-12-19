import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,  // Fixing the typo "true" to boolean true
    },
    type: {
      type: String,
      required: true,
      enum: ["like", "comment", "connectionAccepted"],
    },
    relatedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    relatedPost: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Add indexes for performance
notificationSchema.index({ recipient: 1 }); // Index on recipient to optimize searches
notificationSchema.index({ type: 1 }); // Index on type if querying by notification type
notificationSchema.index({ read: 1 }); // Index on read status if filtering by read/unread status
notificationSchema.index({ relatedUser: 1 }); // Index on relatedUser to speed up lookup on related users
notificationSchema.index({ relatedPost: 1 }); // Index on relatedPost for post-based lookups

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;
