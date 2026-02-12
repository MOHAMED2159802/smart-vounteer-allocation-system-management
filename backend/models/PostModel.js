const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    organizationID: {
      type: String,
      required: true,
    },
    organizationName: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    mode: {
      type: String,
      required: true,
      enum: ["online", "offline"],
    },
    noOfVolunteerNeed: {
      type: String,
      required: true,
    },
    outOf: {
      type: Number,
      default: 0,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    volunteer: {
      type: Array,
      default: [],
    },
    requests: {
      type: Array,
      default: [],
    },
    role: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const PostModel = mongoose.model("Posts", postSchema);

module.exports = PostModel;
