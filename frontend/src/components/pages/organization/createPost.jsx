import React, { useState } from "react";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { useFormik } from "formik";
import { LocalizationProvider, DatePicker, TimePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import Snackbar from "@mui/material/Snackbar";
import { Alert } from "@mui/material";
import * as Yup from "yup";


const CreatePost = () => {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const formatDate = (date) => {
    const options = { year: 'numeric', month: 'numeric', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-GB', options);
  };

  const formatTime = (time) => {
    const options = { hour: 'numeric', minute: 'numeric', hour12: true };
    return new Date(time).toLocaleTimeString('en-GB', options);
  };

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      date: null,
      startTime: null,
      endTime: null,
      location: "",
      mode: "",
      volunteersNeeded: "",
      phoneNumber: "",
      role: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Event title is required"),
      description: Yup.string().required("Event description is required"),
      date: Yup.date().nullable().required("Event date is required"),
      startTime: Yup.date().nullable().required("Start time is required"),
      endTime: Yup.date().nullable().required("End time is required"),
      location: Yup.string().required("Location is required"),
      mode: Yup.string().required("Mode is required"),
      volunteersNeeded: Yup.number()
        .typeError("Must be a number")
        .min(1, "At least 1 volunteer is required")
        .required("Number of volunteers is required"),
      phoneNumber: Yup.string()
        .matches(/^\d{10}$/, "Must be a valid 10-digit phone number")
        .required("Phone number is required"),
      role: Yup.string().required("Volunteer role is required"),
    }),
    onSubmit: async (values) => {
      const token = localStorage.getItem("accessTokenForVolunteer");
      const decodedToken = jwtDecode(token);
      const formattedValues = {
        ...values,
        noOfVolunteerNeed: values.volunteersNeeded,
        organizationID: decodedToken.organizationID,
        organizationName: decodedToken.organizationName,
        date: formatDate(values.date),
        startTime: formatTime(values.startTime),
        endTime: formatTime(values.endTime)
      };
      try {
        const res = await axios.post(
          "http://localhost:5000/organization/createPost",
          formattedValues
        );
        if (res.status === 201) {
          formik.resetForm();
          setShowSuccessMessage(true);
        }
      } catch (error) {
        console.error("Error submitting post", error);
      }
    },
  });

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          padding: 2,
          backgroundColor: "#f5f5f5",
        }}
      >
        <Card sx={{ maxWidth: 700, width: "100%" }}>
          <CardContent>
            <Typography align="center" style={{ fontFamily: "Poppins", fontSize: "22px" }} gutterBottom>
              CREATE EVENT
            </Typography>
            <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Event Title"
                    name="title"
                    value={formik.values.title}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.title && Boolean(formik.errors.title)}
                    helperText={formik.touched.title && formik.errors.title}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    label="Event Description"
                    name="description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.description && Boolean(formik.errors.description)
                    }
                    helperText={
                      formik.touched.description && formik.errors.description
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <DatePicker
                    label="Event Date"
                    disablePast
                    value={formik.values.date}
                    onChange={(value) => formik.setFieldValue("date", value)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        error={formik.touched.date && Boolean(formik.errors.date)}
                        helperText={formik.touched.date && formik.errors.date}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TimePicker
                    label="Start Time"
                    value={formik.values.startTime}
                    onChange={(value) => formik.setFieldValue("startTime", value)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        error={
                          formik.touched.startTime && Boolean(formik.errors.startTime)
                        }
                        helperText={formik.touched.startTime && formik.errors.startTime}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TimePicker
                    label="End Time"
                    value={formik.values.endTime}
                    onChange={(value) => formik.setFieldValue("endTime", value)}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        error={formik.touched.endTime && Boolean(formik.errors.endTime)}
                        helperText={formik.touched.endTime && formik.errors.endTime}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Location"
                    name="location"
                    value={formik.values.location}
                    onChange={formik.handleChange}
                    autoComplete="off"
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.location && Boolean(formik.errors.location)
                    }
                    helperText={
                      formik.touched.location && formik.errors.location
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    label="Mode"
                    name="mode"
                    value={formik.values.mode}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.mode && Boolean(formik.errors.mode)}
                    helperText={formik.touched.mode && formik.errors.mode}
                  >
                    <MenuItem value="online">Online</MenuItem>
                    <MenuItem value="offline">Offline</MenuItem>
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Number of Volunteers Needed"
                    name="volunteersNeeded"
                    value={formik.values.volunteersNeeded}
                    autoComplete="off"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.volunteersNeeded &&
                      Boolean(formik.errors.volunteersNeeded)
                    }
                    helperText={
                      formik.touched.volunteersNeeded &&
                      formik.errors.volunteersNeeded
                    }
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    name="phoneNumber"
                    value={formik.values.phoneNumber}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    autoComplete="off"
                    error={
                      formik.touched.phoneNumber &&
                      Boolean(formik.errors.phoneNumber)
                    }
                    helperText={
                      formik.touched.phoneNumber && formik.errors.phoneNumber
                    }
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Volunteer Role"
                    name="role"
                    autoComplete="off"
                    value={formik.values.role}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.role && Boolean(formik.errors.role)}
                    helperText={formik.touched.role && formik.errors.role}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    fullWidth
                    type="submit"
                    variant="contained"
                    color="primary"

                  >
                    Submit
                  </Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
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
              Event created successfully!
            </Alert>
          </Snackbar>
        </Card>
      </Box>
    </LocalizationProvider>
  );
};

export default CreatePost;
