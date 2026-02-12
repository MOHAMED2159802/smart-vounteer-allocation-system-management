const PostModel = require("../models/PostModel");
const AppliedEventModel = require("../models/AppliedEventModel");
const UserModel = require("../models/UserModel");

const fetchPost = async (req, res) => {
  try {
    const posts = await PostModel.find();
    return res.status(200).json({ posts });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error.message });
  }
};

const sendRequests = async (req, res) => {
  try {
    const id = req.body[0];
    const requestData = req.body[1];

    const post = await PostModel.findById(id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const alreadyExistsInVolunteers = post.volunteer.some(
      (volunteer) => volunteer.id === requestData.id
    );
    const alreadyExistsInRequests = post.requests.some(
      (request) => request.id === requestData.id
    );

    if (alreadyExistsInVolunteers || alreadyExistsInRequests) {
      return res
        .status(201)
        .json({ message: "You already sent a request for this event" });
    }
    post.requests.push(requestData);
    await post.save();

    const event = new AppliedEventModel();
    event.id = requestData.id;
    event.organizationID = post.organizationID;
    event.organizationName = post.organizationName;
    event.title = post.title;
    event.description = post.description;
    event.date = post.date;
    event.startTime = post.startTime;
    event.endTime = post.endTime;
    event.mode = post.mode;
    event.location = post.location;
    event.phoneNumber = post.phoneNumber;
    event.role = post.role;
    event.noOfVolunteerNeed = post.noOfVolunteerNeed;
    event.status = "waiting";

    await event.save();

    res
      .status(200)
      .json({ message: "Request has been submitted successfully.", post });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "An error occurred", error });
  }
};

const getAppliedEvent = async (req, res) => {
  try {
    const id = req.body[0];
    const events = await AppliedEventModel.find({ id });
    return res.status(201).json({ events });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "An error occurred", error });
  }
};

const activityReport = async (req, res) => {
  try {
    const id = req.body[0];
    const user = await UserModel.findOne({ _id: id });
    res
      .status(201)
      .json({ totalHours: user.totalHours, noOfAttended: user.noOfAttended });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "An error occurred", error });
  }
};

const ApprovedEvent = async (req, res) => {
  try {
    const id = req.body[0];
    const acceptedEvents = await AppliedEventModel.find({
      id: id,
      status: "accepted",
    });

    const events = await Promise.all(
      acceptedEvents.map(async (element) => {
        return await PostModel.find({
          organizationID: element.organizationID,
          organizationName: element.organizationName,
          title: element.title,
          startTime: element.startTime,
          endTime: element.endTime,
          date: element.date,
        });
      })
    );

    res.status(200).json({ events });
  } catch (error) {
    console.error("Error in ApprovedEvent:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = {
  fetchPost,
  sendRequests,
  getAppliedEvent,
  activityReport,
  ApprovedEvent,
};
