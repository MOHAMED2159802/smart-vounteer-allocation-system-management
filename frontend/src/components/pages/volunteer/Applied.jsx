import React, { useState, useEffect } from "react";
import axios from "axios";
import { Box, Grid, Avatar, Typography, Card, CardContent } from "@mui/material";
import { jwtDecode } from "jwt-decode";

const Applied = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("accessTokenForVolunteer");
      const decodedToken = jwtDecode(token);
      const res = await axios.post("http://localhost:5000/volunteer/getAppliedEvent", [decodedToken.id]);
      if (res.status === 201) {
        setEvents(res.data.events.reverse());
      }
    };
    fetchData();
  }, []);

  return (
    <Box sx={{ width: "100%", minHeight: events.length >0 ?  "100vh" : "50vh", backgroundColor: "#f0f4f7", padding: 3 }}>
      <Typography variant="h5" sx={{ fontFamily: "Poppins", mb: 3, textAlign: "center", color: "seagreen" }}>
        APPLIED RECENT EVENTS
      </Typography>
      {
        events.length > 0 ? (
          events.map((event, index) => (
            <Card key={index} sx={{ width: "70vw", mx: "auto", mt: 3, padding: 2, boxShadow: 3 }}>
              <CardContent>
                <Grid container alignItems="center" mb={2}>
                  <Grid item xs={12} sm={6} sx={{ display: "flex", alignItems: "center" }}>
                    <Avatar sx={{ bgcolor: "#aa1910", mr: 2 }}>
                      {event.organizationName?.[0]}
                    </Avatar>
                    <Typography style={{ fontFamily: "Poppins" }} variant="h5">
                      {event.organizationName}
                    </Typography>
                  </Grid>
                </Grid>
                <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="h6" gutterBottom>
                  {event.title}
                </Typography>
                <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body1" color="text.secondary" gutterBottom>
                  {event.description}
                </Typography>
                <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body2" color="text.secondary" gutterBottom>
                  <strong>Location:</strong> {event.location}
                </Typography>
                <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body2" color="text.secondary" gutterBottom>
                  <strong>Role:</strong> {event.role}
                </Typography>
                <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body2" color="text.secondary" gutterBottom>
                  <strong>Date:</strong> {event.date}
                </Typography>
                <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body2" color="text.secondary" gutterBottom>
                  <strong>Time:</strong> {event.startTime} - {event.endTime}
                </Typography>
                <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body2" color="text.secondary" gutterBottom>
                  <strong>Volunteers Needed:</strong> {event.noOfVolunteerNeed}
                </Typography >
                <Typography style={{ fontFamily: "Poppins" }} variant="body2" color="text.secondary" gutterBottom>
                  <strong>Status: </strong>{event.status}
                </Typography>
              </CardContent>
            </Card>
          ))
        ) : (
          <Typography align="center" style={{ fontFamily: "Poppins" }}>No recent applications have been found.</Typography>
        )
      }
    </Box>
  );
};

export default Applied;
