import mongoose from "mongoose";

const connectionRequestSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

// Add indexes for performance
connectionRequestSchema.index({ sender: 1 }); // Index on sender to speed up searches for requests sent by a user
connectionRequestSchema.index({ recipient: 1 }); // Index on recipient to speed up searches for requests received by a user
connectionRequestSchema.index({ status: 1 }); // Index on status for filtering by status (e.g., pending, accepted)

const ConnectionRequest = mongoose.model("ConnectionRequest", connectionRequestSchema);

export default ConnectionRequest;
