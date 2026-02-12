const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
require("dotenv").config();
app.use(cors());
app.use(express.json());

const user = require("./routes/User");
const organization =require("./routes/Organization");
const volunteer =require("./routes/Volunteer");

mongoose.connect("mongodb://127.0.0.1:27017/VOLUNTEER");

app.use("/", user);
app.use("/organization",organization);
app.use("/volunteer",volunteer);

app.listen(5000, () => {
  console.log("Server is running on PORT 5000");
});
