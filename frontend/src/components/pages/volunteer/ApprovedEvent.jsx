import React, { useEffect, useState } from "react";
import {

  useTheme,
  useMediaQuery,
} from "@mui/material";
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { styled } from "@mui/material/styles";
import {jwtDecode} from "jwt-decode";
import axios from "axios";

const ApprovedEvent = () => {
  const [postDetails, setPostDetails] = useState([]);

  useEffect(() => {
    const fetchApprovedEvent = async () => {
      try {
        const token = localStorage.getItem("accessTokenForVolunteer");
        const decodedToken = jwtDecode(token);
        const res = await axios.post(
          "http://localhost:5000/volunteer/ApprovedEvent",
          [decodedToken.id]
        );
        const flattenedData = res.data.events.flat().reverse();
        setPostDetails(flattenedData);
      } catch (error) {
        console.error("Error fetching approved events:", error.message);
      }
    };
    fetchApprovedEvent();
  }, []);

  const theme = useTheme();
  const isSmaller = useMediaQuery(theme.breakpoints.down("sm"));
  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    "&.MuiTableCell-head": {
      backgroundColor: theme.palette.common.black,
      color: theme.palette.common.white,
      textAlign: "center",
    },
    "&.MuiTableCell-body": {
      fontSize: 14,
      textAlign: "center",
    },
  }));

  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    "&:nth-of-type(odd)": {
      backgroundColor: theme.palette.action.hover,
    },
    "&:last-child td, &:last-child th": {
      border: 0,
    },
  }));

  return (
    <div>
      {postDetails.length > 0 ? (
        postDetails.map((event, index) => (
          <div key={index}>
            <Box
              sx={{
                width: "75vw",
                backgroundColor: "seagreen",
                padding: "16px",
                color: "#fff",
                mb: 2,
              }}
            >
              <Grid container alignItems="center">
                <Grid item xs={12} sm={6} sx={{ display: "flex", alignItems: "center" }}>
                  <Avatar sx={{ bgcolor: "#F08080", mr: 2 }}>
                    {event.organizationName?.[0] || "O"}
                  </Avatar>
                  <Typography style={{ fontFamily: "Poppins" }} variant="h5">
                    {event.organizationName || "Organization Name"}
                  </Typography>
                </Grid>
              </Grid>
            </Box>

            <Card sx={{ width: "75vw", mb: 2 }}>
              <CardContent>
                <Typography
                  style={{ fontFamily: "Poppins" }}
                  mb={2}
                  variant="h6"
                  gutterBottom
                >
                  {event.title || "Event Title"}
                </Typography>
                <Typography
                  style={{ fontFamily: "Poppins" }}
                  mb={2}
                  variant="body1"
                  color="text.secondary"
                  gutterBottom
                >
                  {event.description || "Event Description"}
                </Typography>
                <Typography
                  style={{ fontFamily: "Poppins" }}
                  mb={2}
                  variant="body2"
                  color="text.secondary"
                  gutterBottom
                >
                  <strong>Location:</strong> {event.location || "N/A"}
                </Typography>
                <Typography
                  style={{ fontFamily: "Poppins" }}
                  mb={2}
                  variant="body2"
                  color="text.secondary"
                  gutterBottom
                >
                  <strong>Role:</strong> {event.role || "N/A"}
                </Typography>
                <Typography
                  style={{ fontFamily: "Poppins" }}
                  mb={2}
                  variant="body2"
                  color="text.secondary"
                  gutterBottom
                >
                  <strong>Date:</strong> {event.date || "N/A"}
                </Typography>
                <Typography
                  style={{ fontFamily: "Poppins" }}
                  mb={2}
                  variant="body2"
                  color="text.secondary"
                  gutterBottom
                >
                  <strong>Time:</strong> {event.startTime || "N/A"} -{" "}
                  {event.endTime || "N/A"}
                </Typography>
                <Typography
                  style={{ fontFamily: "Poppins" }}
                  mb={2}
                  variant="body2"
                  color="text.secondary"
                  gutterBottom
                >
                  <strong>Volunteers Needed:</strong> {event.noOfVolunteerNeed || "N/A"}
                </Typography>
                <Typography
                  style={{ fontFamily: "Poppins" }}
                  mb={2}
                  variant="body2"
                  color="text.secondary"
                  gutterBottom
                >
                  <strong>Filled:</strong> {event.outOf || 0} / {event.noOfVolunteerNeed || 0}
                </Typography>
              </CardContent>
            </Card>

            <Grid item xs={12} md={6} sx={{ mt: 2,mb:5 }}>
              <Typography
                variant="h6"
                style={{ fontFamily: "Poppins", textTransform: "uppercase" }}
                mb={2}
              >
                Volunteers
              </Typography>
              <Card style={{ width: isSmaller ? "300px" : "100%" }}>
                <CardContent>
                  <TableContainer sx={{ maxHeight: 200 }}>
                    <Table stickyHeader>
                      <TableHead>
                        <TableRow>
                          <StyledTableCell style={{ fontFamily: "Poppins" }}>
                            Name
                          </StyledTableCell>
                          <StyledTableCell style={{ fontFamily: "Poppins" }}>
                            Age
                          </StyledTableCell>
                          <StyledTableCell style={{ fontFamily: "Poppins" }}>
                            Email
                          </StyledTableCell>
                          <StyledTableCell style={{ fontFamily: "Poppins" }}>
                            Phone Number
                          </StyledTableCell>
                          <StyledTableCell style={{ fontFamily: "Poppins" }}>
                            Address
                          </StyledTableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {event.volunteer?.length > 0 ? (
                          event.volunteer.map((volunteer, vIndex) => (
                            <StyledTableRow key={vIndex}>
                              <StyledTableCell style={{ fontFamily: "Poppins" }}>
                                {volunteer.name}
                              </StyledTableCell>
                              <StyledTableCell style={{ fontFamily: "Poppins" }}>
                                {volunteer.age}
                              </StyledTableCell>
                              <StyledTableCell style={{ fontFamily: "Poppins" }}>
                                {volunteer.email}
                              </StyledTableCell>
                              <StyledTableCell style={{ fontFamily: "Poppins" }}>
                                {volunteer.phoneNumber}
                              </StyledTableCell>
                              <StyledTableCell style={{ fontFamily: "Poppins" }}>
                                {volunteer.address}
                              </StyledTableCell>
                            </StyledTableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell
                              style={{ fontFamily: "Poppins" }}
                              colSpan={5}
                              align="center"
                            >
                              No volunteers found
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </CardContent>
              </Card>
            </Grid>
          </div>
        ))
      ) : (
        <Typography style={{fontFamily:"Poppins",margin:"10px 0"}}>No recent applied events found</Typography>
      )}
    </div>
  );
};

export default ApprovedEvent;
