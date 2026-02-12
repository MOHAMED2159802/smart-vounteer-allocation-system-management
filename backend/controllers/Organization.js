const Users = require("../models/UserModel");
const PostModel = require("../models/PostModel");
const UserModel = require("../models/UserModel");
const AppliedEventModel = require("../models/AppliedEventModel");
const mailer = require("../mailer");

const volunteerList = async (req, res) => {
  try {
    const usersList = await Users.find();
    return res.status(200).json({ usersList });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

const createPost = async (req, res) => {
  try {
    const newPost = new PostModel(req.body);
    await newPost.save();
    res
      .status(201)
      .json({ message: "Post created successfully", post: newPost });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating post", error });
  }
};

const prevPost = async (req, res) => {
  try {
    const id = req.body[0];
    const posteds = await PostModel.find({ organizationID: id });

    if (!posteds) {
      return res.status(404).json({ message: "Post not found" });
    }
    return res.status(200).json({ posteds });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: error.message });
  }
};

const setVolunteer = async (req, res) => {
  try {
    const volunteer = req.body[0];
    const eventDetails = req.body[1];

    const eventData = await PostModel.findById(eventDetails._id);
    const user = await UserModel.findById(volunteer.id);

    if (!eventData || !user) {
      return res.status(404).json({ message: "Event or User not found" });
    }

    eventData.requests = eventData.requests.filter(
      (request) => request.id !== volunteer.id
    );

    const startTimeStr = eventData.startTime;
    const endTimeStr = eventData.endTime;

    const convertTo24Hour = (timeStr) => {
      const [time, modifier] = timeStr.split(" ");
      let [hours, minutes] = time.split(":").map(Number);

      if (modifier.toLowerCase() === "pm" && hours !== 12) {
        hours += 12;
      }
      if (modifier.toLowerCase() === "am" && hours === 12) {
        hours = 0;
      }

      return new Date(
        `1970-01-01T${String(hours).padStart(2, "0")}:${String(
          minutes
        ).padStart(2, "0")}`
      );
    };

    const startTime = convertTo24Hour(startTimeStr);
    const endTime = convertTo24Hour(endTimeStr);

    const differenceInMs = endTime - startTime;

    if (isNaN(differenceInMs)) {
      return res
        .status(400)
        .json({ message: "Invalid time difference calculation" });
    }

    const hours = Math.floor(differenceInMs / (1000 * 60 * 60));
    const minutes = Math.floor(
      (differenceInMs % (1000 * 60 * 60)) / (1000 * 60)
    );

    const totalHours = hours + minutes / 60;

    if (isNaN(totalHours)) {
      return res
        .status(400)
        .json({ message: "Calculated totalHours is invalid" });
    }
    volunteer.totalHours += totalHours;
    volunteer.noOfAttended += 1;
    eventData.volunteer.push(volunteer);

    eventData.outOf += 1;

    user.noOfAttended += 1;
    user.totalHours += totalHours;


    const changeStatus = await AppliedEventModel.findOne({
      id: volunteer.id,
      title: eventData.title,
      date: eventData.date,
      startTime: eventData.startTime,
      endTime: eventData.endTime,
    });
    changeStatus.status = "accepted";
    await mailer(
      user.email,
      eventData.title,
      eventData.description,
      eventData.date,
      eventData.startTime,
      eventData.endTime,
      eventData.phoneNumber,
      eventData.organizationName
    );

    await changeStatus.save();
    await eventData.save();
    await user.save();
    
    res
      .status(200)
      .json({ message: "Volunteer added successfully", eventData });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error occurred while adding volunteer" });
  }
};

module.exports = {
  volunteerList,
  createPost,
  prevPost,
  setVolunteer,
};
