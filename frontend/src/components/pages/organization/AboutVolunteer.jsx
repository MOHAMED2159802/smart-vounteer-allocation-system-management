import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Card, CardContent, Typography, Grid, Box, Divider } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AboutVolunteer = () => {
    const location = useLocation();
    const [userDetails, setUserDetails] = useState({});


    useEffect(() => {
        const { volunteer } = location.state;

        console.log(volunteer);
        setUserDetails(volunteer);
    }, [location]);

    const chartData = userDetails
        ? [
            { name: "Attended", value: userDetails.noOfAttended },
            { name: "Total Hours", value: userDetails.totalHours },
        ]
        : [];


    return (
        <Box sx={{ fontFamily: 'Poppins', padding: '30px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
            <Grid container spacing={3} justifyContent="center">
                <Grid item xs={12} sm={8} md={6}>
                    <Card sx={{ boxShadow: 3, borderRadius: 2 }}>
                        <CardContent>
                            <Typography style={{fontFamily:"Poppins"}} variant="h4" gutterBottom align="center" color="primary">
                                VOLUNTEER
                            </Typography>
                            <Divider sx={{ marginBottom: 2 }} />
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <Typography style={{fontFamily:"Poppins"}} color="textSecondary">
                                        <strong>Name:</strong> {userDetails.name}
                                    </Typography>
                                </Grid>
                                <Grid item xs={12}>
                                    <Typography style={{fontFamily:"Poppins"}}  color="textSecondary">
                                        <strong>Email:</strong> {userDetails.email}
                                    </Typography>
                                </Grid>
                                <Grid item xs={12}>
                                    <Typography style={{fontFamily:"Poppins"}}  color="textSecondary">
                                        <strong>Age:</strong> {userDetails.age}
                                    </Typography>
                                </Grid>
                                <Grid item xs={12}>
                                    <Typography style={{fontFamily:"Poppins"}}  color="textSecondary">
                                        <strong>Phone Number:</strong> {userDetails.phoneNumber}
                                    </Typography>
                                </Grid>
                                <Grid item xs={12}>
                                    <Typography style={{fontFamily:"Poppins"}}  color="textSecondary">
                                        <strong>Address:</strong> {userDetails.address}
                                    </Typography>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                    <Box sx={{ height: 400, p: 3,mt:5 }}>
                        <Typography align='center' mb={3} style={{ fontFamily: "Poppins",textTransform:"uppercase" }} variant="h6" gutterBottom>
                            Activity Report
                        </Typography>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="value" fill="#8884d8" barSize={50} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}

export default AboutVolunteer;
