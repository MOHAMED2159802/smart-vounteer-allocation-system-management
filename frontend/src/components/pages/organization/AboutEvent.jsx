import React, { useEffect, useState } from 'react';
import { useLocation } from "react-router-dom";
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
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { styled } from '@mui/material/styles';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const GradientCircularProgress = () => (
    <React.Fragment>
        <svg width={0} height={0}>
            <defs>
                <linearGradient id="my_gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#e01cd5" />
                    <stop offset="100%" stopColor="#1CB5E0" />
                </linearGradient>
            </defs>
        </svg>
        <CircularProgress sx={{ 'svg circle': { stroke: 'url(#my_gradient)' } }} />
    </React.Fragment>
);

const AboutEvent = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [postDetails, setPostDetails] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const { post } = location.state;
        console.log(post);
        setPostDetails(post);
    }, []);

    const StyledTableCell = styled(TableCell)(({ theme }) => ({
        '&.MuiTableCell-head': {
            backgroundColor: theme.palette.common.black,
            color: theme.palette.common.white,
            textAlign: "center",
        },
        '&.MuiTableCell-body': {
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

    const handleApprove = async (user) => {
        setLoading(true);
        try {
            const res = await axios.post("http://localhost:5000/organization/setVolunteer", [user, postDetails]);
            if (res.status === 200) {
                setPostDetails((prevDetails) => ({
                    ...prevDetails,
                    requests: prevDetails.requests.filter((request) => request.id !== user.id),
                    volunteer: [...prevDetails.volunteer, user],
                }));
            }
        } catch (error) {
            console.error("Error adding volunteer:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Box sx={{ width: "70vw", backgroundColor: "seagreen", padding: "16px", color: "#fff" }}>
                <Grid container alignItems="center">
                    <Grid item xs={12} sm={6} sx={{ display: "flex", alignItems: "center" }}>
                        <Avatar sx={{ bgcolor: "#F08080", mr: 2 }}>
                            {postDetails?.organizationName?.[0]}
                        </Avatar>
                        <Typography style={{ fontFamily: "Poppins" }} variant="h5">
                            {postDetails?.organizationName}
                        </Typography>
                    </Grid>
                </Grid>
            </Box>

            <Card sx={{ width: "70vw", mx: "auto", mt: 1 }}>
                <CardContent>
                    <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="h6" gutterBottom>
                        {postDetails?.title}
                    </Typography>
                    <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body1" color="text.secondary" gutterBottom>
                        {postDetails?.description}
                    </Typography>
                    <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body2" color="text.secondary" gutterBottom>
                        <strong>Location:</strong> {postDetails?.location}
                    </Typography>
                    <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body2" color="text.secondary" gutterBottom>
                        <strong>Role:</strong> {postDetails?.role}
                    </Typography>
                    <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body2" color="text.secondary" gutterBottom>
                        <strong>Date:</strong> {postDetails?.date}
                    </Typography>
                    <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body2" color="text.secondary" gutterBottom>
                        <strong>Time:</strong> {postDetails?.startTime} - {postDetails?.endTime}
                    </Typography>
                    <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body2" color="text.secondary" gutterBottom>
                        <strong>Volunteers Needed:</strong> {postDetails?.noOfVolunteerNeed}
                    </Typography>
                    <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="body2" color="text.secondary" gutterBottom>
                        <strong>Filled:</strong> {postDetails?.outOf} / {postDetails?.noOfVolunteerNeed}
                    </Typography>



                    <Grid container spacing={3} mt={3}>
                        <Grid item xs={12} md={6}>
                            <Typography variant="h6" style={{ fontFamily: "Poppins",textTransform:"uppercase" }} mb={2}>
                                Requests
                            </Typography>
                            <Card>
                                <CardContent>
                                    <TableContainer sx={{ maxHeight: 400 }}>
                                        <Table stickyHeader>
                                            <TableHead>
                                                <TableRow>
                                                    <StyledTableCell style={{fontFamily:"Poppins"}}>Name</StyledTableCell>
                                                    <StyledTableCell style={{fontFamily:"Poppins"}}>Age</StyledTableCell>
                                                    <StyledTableCell style={{fontFamily:"Poppins"}}>Email</StyledTableCell>
                                                    <StyledTableCell style={{fontFamily:"Poppins"}}>Approval</StyledTableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {postDetails?.requests?.length > 0 ? (
                                                    postDetails.requests.map((request, index) => (
                                                        <StyledTableRow key={index}>
                                                            <StyledTableCell  onClick={() => navigate("/AboutVolunteer", { state: { volunteer: request } })} style={{ fontFamily:"Poppins",cursor: "pointer" }}>
                                                                {request.name}
                                                            </StyledTableCell>
                                                            <StyledTableCell style={{fontFamily:"Poppins"}}>{request.age}</StyledTableCell>
                                                            <StyledTableCell style={{fontFamily:"Poppins"}}>{request.email}</StyledTableCell>
                                                            <StyledTableCell>
                                                                <Button
                                                                    style={{fontFamily:"Poppins"}}
                                                                    onClick={() => handleApprove(request)}
                                                                    disabled={loading}
                                                                >
                                                                    {loading ? <GradientCircularProgress /> : "Approve"}
                                                                </Button>
                                                            </StyledTableCell>
                                                        </StyledTableRow>
                                                    ))
                                                ) : (
                                                    <TableRow>
                                                        <TableCell style={{fontFamily:"Poppins"}} colSpan={4} align="center">
                                                            No requests found
                                                        </TableCell>
                                                    </TableRow>
                                                )}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Typography variant="h6" style={{ fontFamily: "Poppins",textTransform:"uppercase" }} mb={2}>
                                Volunteers
                            </Typography>
                            <Card>
                                <CardContent>
                                    <TableContainer sx={{ maxHeight: 400 }}>
                                        <Table stickyHeader>
                                            <TableHead>
                                                <TableRow>
                                                    <StyledTableCell style={{ fontFamily: "Poppins" }}>Name</StyledTableCell>
                                                    <StyledTableCell style={{ fontFamily: "Poppins" }}>Age</StyledTableCell>
                                                    <StyledTableCell style={{ fontFamily: "Poppins" }}>phoneNumber</StyledTableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {postDetails?.volunteer?.length > 0 ? (
                                                    postDetails?.volunteer?.map((volunteer, index) => (
                                                        <StyledTableRow key={index}>
                                                            <StyledTableCell onClick={() => navigate("/AboutVolunteer", { state: { volunteer } })} style={{ fontFamily: "Poppins", cursor: "pointer" }}>{volunteer.name}</StyledTableCell>
                                                            <StyledTableCell style={{ fontFamily: "Poppins" }}>{volunteer.age}</StyledTableCell>
                                                            <StyledTableCell style={{ fontFamily: "Poppins" }}>{volunteer.phoneNumber}</StyledTableCell>
                                                        </StyledTableRow>
                                                    ))
                                                ) : (
                                                    <TableRow>
                                                        <TableCell style={{ fontFamily: "Poppins" }} colSpan={3} align="center">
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
                    </Grid>
                </CardContent>
            </Card>
        </div>
    );
};

export default AboutEvent;
