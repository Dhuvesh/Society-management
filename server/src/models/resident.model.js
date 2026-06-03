import mongoose from "mongoose";

const residentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    role: {
      type: String,
      enum: ["admin", "owner", "tenant", "security"],
      default: "owner",
    },

    residentType: {
      type: String,
      enum: ["owner", "tenant"],
      default: "owner",
    },

    flat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Flat",
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "blocked"],
      default: "pending",
    },

    emergencyContact: {
      name: String,
      relation: String,
      phone: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Resident", residentSchema);