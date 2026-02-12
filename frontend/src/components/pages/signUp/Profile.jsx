import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import {
  accordionActionsClasses,
} from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import Alert from "@mui/material/Alert";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import axios from "axios";

const Profile = () => {
  const [userDetails, setUserDetails] = useState(null);
  const [error, setError] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [editableDetails, setEditableDetails] = useState({});

  useEffect(() => {
    try {
      const token = localStorage.getItem("accessTokenForVolunteer");
      if (token) {
        const decodedToken = jwtDecode(token);
        setUserDetails(decodedToken);
        setEditableDetails(decodedToken);
      } else {
        setError("No valid token found. Please log in.");
      }
    } catch (err) {
      setError("Error decoding token. Ensure it's valid.");
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditableDetails((prev) => ({
      ...prev,
      [name]: value, id: userDetails.id, noOfAttended: userDetails.noOfAttended, organizationID: userDetails?.organizationID
    }));
  };

  const handleUpdate = async () => {
    console.log(editableDetails);
    const res = await axios.post("http://localhost:5000/updateData", editableDetails);
    await localStorage.setItem("accessTokenForVolunteer", res.data.accessToken);
    setShowSuccessMessage(!showSuccessMessage);
    console.log(accordionActionsClasses);
    window.location.reload();
  };

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!userDetails) {
    return (
      <Typography variant="h6" align="center" mt={4}>
        Loading user details...
      </Typography>
    );
  }

  const isVolunteer = userDetails.type === "volunteer";

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      minHeight="100vh"
      sx={{ fontFamily: "Poppins" }}
    >
      <Avatar
        sx={{
          bgcolor: "#1976d2",
          width: 100,
          height: 100,
          fontSize: 40,
          mb: 2,
          textTransform: "uppercase",
          mt: 2,
        }}
      >
        {isVolunteer ? userDetails.name?.[0] : userDetails.organizationName?.[0]}
      </Avatar>
      <Typography
        variant="h5"
        sx={{ mb: 4, fontFamily: "Poppins, sans-serif" }}
      >
        {isVolunteer ? userDetails.name : userDetails.organizationName}
      </Typography>

      <Box sx={{ width: "100%", maxWidth: 400, px: 2 }}>
        {isVolunteer ? (
          <>
            <TextField
              fullWidth
              label="Volunteer Name"
              name="name"
              value={editableDetails.name || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Age"
              name="age"
              value={editableDetails.age || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Phone"
              name="phoneNumber"
              value={editableDetails.phoneNumber || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Address"
              name="address"
              value={editableDetails.address || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={editableDetails.email || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Type"
              name="type"
              value={editableDetails.type || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
              InputProps={{ readOnly: true }}
            />
            <TextField
              fullWidth
              label="No. of Sessions Attended"
              name="noOfAttended"
              value={editableDetails.noOfAttended}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
              InputProps={{ readOnly: true }}
            />
          </>
        ) : (
          <>
            <TextField
              fullWidth
              label="Organization name"
              name="organizationName"
              value={editableDetails.organizationName || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Organization ID"
              name="organizationID"
              value={editableDetails.organizationID || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
              InputProps={{ readOnly: true }}
            />
            <TextField
              fullWidth
              label="Phone"
              name="phoneNumber"
              value={editableDetails.phoneNumber || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Address"
              name="address"
              value={editableDetails.address || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={editableDetails.email || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Type"
              name="type"
              value={editableDetails.type || ""}
              onChange={handleInputChange}
              variant="outlined"
              margin="normal"
              InputProps={{ readOnly: true }}
            />
          </>
        )}
      </Box>

      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 4, px: 4 }}
        onClick={handleUpdate}
      >
        Update
      </Button>
      <Snackbar
        open={showSuccessMessage}
        autoHideDuration={3000}
        onClose={() => setShowSuccessMessage(false)}
      >
        <Alert
          onClose={() => setShowSuccessMessage(false)}
          severity="success"
          sx={{ width: "100%" }}
        >
          Updated successfully
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Profile;
