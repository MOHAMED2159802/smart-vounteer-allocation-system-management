import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CircularProgress, Typography, Box } from '@mui/material';
import { jwtDecode } from 'jwt-decode';
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material";
import axios from 'axios';

const Report = () => {
    const [userData, setUserData] = useState({ totalHours: 0, noOfAttended: 0 });
    const [loading, setLoading] = useState(true);
    const theme = useTheme();
    const isSmaller = useMediaQuery(theme.breakpoints.down("sm"));

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem("accessTokenForVolunteer");
            if (!token) {
                console.error("No access token found");
                setLoading(false);
                return;
            }
            try {
                const user = jwtDecode(token);
                const res = await axios.post("http://localhost:5000/volunteer/activityReport", [user.id]);
                if (res.status == 201) {
                    const { totalHours, noOfAttended } = res.data;
                    setUserData({ totalHours, noOfAttended });
                }
            } catch (error) {
                console.error("Error decoding token:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const chartData = userData
        ? [
            { name: "Attended", value: userData.noOfAttended },
            { name: "Total Hours", value: userData.totalHours },
        ]
        : [];

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
                <CircularProgress />
            </Box>
        );
    }

    if (!userData) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
                <Typography variant="h6">No data available</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ width: isSmaller ? "90vw" : '50vw', height: 400, p: 3 }}>
            <Typography style={{ fontFamily: "Poppins" }} variant="h5" gutterBottom>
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
    );
};

export default Report;
