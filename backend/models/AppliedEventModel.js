const mongoose = require("mongoose");

const appliedEventSchema = new mongoose.Schema({
  id: {
    type: String,
    require: true,
  },
  organizationID: {
    type: String,
    required: true,
  },
  organizationName: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  mode: { type: String, required: true },
  location: { type: String, required: true },
  phoneNumber: { type: String },
  role: { type: String, required: true },
  noOfVolunteerNeed: { type: Number, required: true },
  status: { type: String, default: "waiting" },
});

const AppliedEventModel = mongoose.model("AppliedEvent", appliedEventSchema);

module.exports = AppliedEventModel;
