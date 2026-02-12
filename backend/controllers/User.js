const jwt = require("jsonwebtoken");
const UserModel = require("../models/UserModel");
const Organization = require("../models/OrganizationModel");
const OrganizationModel = require("../models/OrganizationModel");

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await UserModel.findOne({ email });
    const organization = await Organization.findOne({ email });

    if (!user && !organization) {
      return res.status(400).json({ message: "User not found" });
    }

    const account = user || organization;
    if (account.password === password) {
      const payload = {
        id: account._id,
        email: account.email,
        name: account.name,
        type: user ? "volunteer" : "organization",
      };

      if (user) {
        payload.age = account.age;
        payload.phoneNumber = account.phoneNumber;
        payload.address = account.address;
        payload.noOfAttended = account.noOfAttended;
        payload.totalHours = account.totalHours;
      } else if (organization) {
        payload.organizationName = account.organizationName;
        payload.organizationID = account.organizationID;
        payload.phoneNumber = account.phoneNumber;
        payload.address = account.address;
      }

      const accessToken = jwt.sign(payload, process.env.AUTH_TOKEN, {
        expiresIn: "1d",
      });
      return res.json({ accessToken });
    } else {
      return res.status(400).json({ message: "Invalid credentials" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};

const signup = async (req, res) => {
  const { email, type } = req.body;

  try {
    const [existingUser, existingOrganization] = await Promise.all([
      UserModel.findOne({ email }),
      Organization.findOne({ email }),
    ]);

    if (existingUser || existingOrganization) {
      return res.status(400).json({ message: "Email already in use" });
    }

    if (type === "organization") {
      const newOrganization = new Organization(req.body);
      await newOrganization.save();
    } else if (type === "volunteer") {
      const newUser = new UserModel(req.body);
      await newUser.save();
    }

    return res.status(201).json({ message: "Success" });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong", error });
  }
};

const updateData = async (req, res) => {
  const {
    type,
    id,
    name,
    age,
    phoneNumber,
    address,
    email,
    organizationName,
    noOfAttended,
    organizationID,
  } = req.body;

  try {
    if (type === "organization") {
      await OrganizationModel.findByIdAndUpdate(
        id,
        { organizationName, phoneNumber, address, email, type },
        { new: true }
      );
    } else if (type === "volunteer") {
      await UserModel.findByIdAndUpdate(
        id,
        { name, age, phoneNumber, address, email, type, noOfAttended },
        { new: true }
      );
    }

    const updatedData =
      type === "organization"
        ? {
            id,
            organizationID,
            organizationName,
            phoneNumber,
            address,
            email,
            type,
          }
        : { id, name, age, phoneNumber, address, email, type, noOfAttended };

    const accessToken = jwt.sign(updatedData, process.env.AUTH_TOKEN);

    return res.status(200).json({ accessToken });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
};

module.exports = updateData;

module.exports = {
  login,
  signup,
  updateData,
};
