import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { useNavigate } from 'react-router-dom';

const VolunteerList = () => {
    const [userList, setUserList] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchList = async () => {
            const res = await axios.post("http://localhost:5000/organization/volunteerList", []);
            setUserList(res.data.usersList);
        };
        fetchList();
    }, []);

    return (
        <div style={{ fontFamily: 'Poppins', padding: '16px' }}>
            <Typography variant="h4" gutterBottom style={{ textAlign: 'center', marginBottom: '24px', fontFamily: "Poppins" }}>
                VOLUNTEERS
            </Typography>
            <Grid style={{ display: "flex", flexWrap: "wrap", }} >
                {userList && userList.map((volunteer) => (
                    volunteer.type === 'volunteer' && (
                        <Grid item xs={12} sm={6} md={4} key={volunteer._id} style={{ marginRight: "15px", marginBottom: "20px", }} >
                            <Card style={{ borderRadius: '5px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)', minWidth: "300px" }}>
                                <CardContent>
                                    <Typography style={{ fontFamily: "Poppins" }} mb={2} variant="h6" gutterBottom>
                                        {volunteer.name}
                                    </Typography>
                                    <Typography style={{ fontFamily: "Poppins" }} mb={2} color="textSecondary">
                                        <strong>Age:</strong> {volunteer.age}
                                    </Typography>
                                    <Typography style={{ fontFamily: "Poppins" }} mb={2} color="textSecondary">
                                        <strong>Email:</strong> {volunteer.email}
                                    </Typography>
                                    <Typography style={{ fontFamily: "Poppins" }} mb={2} color="textSecondary">
                                        <strong>Address:</strong> {volunteer.address}
                                    </Typography>   
                                </CardContent>
                                <Button onClick={() => navigate("/AboutVolunteer", { state: { volunteer } })} style={{ fontFamily: "Poppins" }} size="small">Learn More</Button>
                            </Card>
                        </Grid>
                    )
                ))}
            </Grid>
        </div>
    );
};

export default VolunteerList;
