import mongoose from "mongoose";

const flatSchema = new mongoose.Schema(
  {
    wing: {
      type: String,
      required: true,
    },

    flatNo: {
      type: String,
      required: true,
    },

    floor: {
      type: Number,
      required: true,
    },

    type: {
      type: String,
      enum: ["1BHK", "2BHK", "3BHK", "4BHK"],
      required: true,
    },

    status: {
      type: String,
      enum: ["vacant", "occupied", "rented"],
      default: "vacant",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Flat", flatSchema);