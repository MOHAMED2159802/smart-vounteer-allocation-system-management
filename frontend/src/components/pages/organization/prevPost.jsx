import React, { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import { formatDistanceToNow } from "date-fns";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import Badge from '@mui/material/Badge';
import { useNavigate } from "react-router-dom";

const PrevPost = () => {
    const [prevPost, setPrevPost] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPrevPost = async () => {
            try {
                const token = localStorage.getItem("accessTokenForVolunteer");
                if (!token) {
                    console.error("No access token found");
                    return;
                }
                const user = jwtDecode(token);
                const res = await axios.post("http://localhost:5000/organization/prevPost", [user.organizationID]);
                setPrevPost(res.data.posteds.reverse());
            } catch (error) {
                console.error("Error fetching previous posts:", error);
            }
        };

        fetchPrevPost();
    }, []);

    const isFutureDate = (postDate) => {
        const currentDate = new Date();
        return postDate > currentDate;
    };

    const parseDate = (dateString) => {
        return new Date(dateString.split('/').reverse().join('/'));
    };

    const handleSeen = async (post) => {
        navigate("/aboutEvent", { state: { post } });
    }

    return (
        <Box sx={{ p: 4 }}>
            {
                prevPost.length > 0 && (
                    <Typography style={{ fontFamily: "Poppins" }} variant="h5" align="center" gutterBottom>
                        POSTED BY YOU
                    </Typography>
                )
            }
            <Grid style={{display:"flex",flexWrap:"wrap",justifyContent:"space-between"}} container spacing={3}>
                {prevPost && prevPost.length > 0 ? (
                    prevPost.map((post) => {
                        const postDate = parseDate(post.date);

                        return (
                            <Grid item xs={12} sm={6} md={4} key={post._id}>
                                <Card sx={{
                                    maxWidth: 350,
                                    minWidth:345,
                                    mx: "auto",
                                    position: "relative",
                                    backgroundColor: isFutureDate(postDate) ? "#f0f0f0" : "white"
                                }}>
                                    <CardContent style={{ marginBottom: "10px" }}>
                                        <Box onClick={() => handleSeen(post)} sx={{ display: "flex", alignItems: "center", mb: 2, cursor: "pointer" }}>
                                            <Avatar sx={{ bgcolor: "primary.main", mr: 2 }}>
                                                {post.organizationName?.[0]}
                                            </Avatar>
                                            <Typography style={{ fontFamily: "Poppins" }} variant="h6">
                                                {post.organizationName}
                                            </Typography>
                                        </Box>
                                        <Typography style={{ fontFamily: "Poppins" }} variant="subtitle1" color="text.secondary" gutterBottom>
                                            {new Date(post.date).toLocaleDateString()}
                                        </Typography>
                                        <Typography style={{ fontFamily: "Poppins" }} variant="subtitle1" color="text.secondary" gutterBottom>
                                            {post.startTime} - {post.endTime}
                                        </Typography>
                                        <Typography style={{ fontFamily: "Poppins" }} variant="h5" gutterBottom>
                                            {post.title}
                                        </Typography>
                                        <Typography style={{ fontFamily: "Poppins" }} variant="body2" color="text.secondary">
                                            {post.description}
                                        </Typography>
                                        <Typography style={{ fontFamily: "Poppins" }} variant="body2" sx={{ mt: 1 }}>
                                            Location: {post.location}
                                        </Typography>
                                        <Typography style={{ fontFamily: "Poppins" }} variant="body2">
                                            Mode: {post.mode}
                                        </Typography>
                                        <Typography style={{ fontFamily: "Poppins" }} variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                            Role: {post.role}
                                        </Typography>
                                        <Typography style={{ fontFamily: "Poppins" }} variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                            {post.outOf} / {post.noOfVolunteerNeed}
                                        </Typography>
                                    </CardContent>
                                    <Stack
                                        direction="row"
                                        justifyContent="flex-end"
                                        alignItems="center"
                                        sx={{
                                            position: "absolute",
                                            bottom: 8,
                                            right: 8,
                                            background: "rgba(0, 0, 0, 0.6)",
                                            color: "#fff",
                                            px: 1,
                                            py: 0.5,
                                            borderRadius: "4px",
                                        }}
                                    >

                                        <Typography variant="caption">
                                            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                                        </Typography>
                                    </Stack>

                                    <Badge
                                        direction="row"
                                        justifyContent="flex-end"
                                        alignItems="center"
                                        sx={{
                                            position: "absolute",
                                            top: 17,
                                            right: 50,
                                            color: "#fff",
                                            px: 1,
                                            py: 0.5,
                                            borderRadius: "4px",
                                        }}
                                        badgeContent={post.requests.length}
                                        color="error"
                                    >
                                    </Badge>


                                    {isFutureDate(postDate) && (
                                        <Box
                                            sx={{
                                                position: "absolute",
                                                top: 10,
                                                right: 10,
                                                width: 16,
                                                height: 16,
                                                borderRadius: "50%",
                                                backgroundColor: "green",
                                                boxShadow: "0 0 5px rgba(0, 0, 0, 0.2)",
                                            }}
                                        />
                                    )}
                                </Card>
                            </Grid>
                        );
                    })
                ) : (
                    <Typography style={{ fontFamily: "Poppins" }}>No previous posts found.</Typography>
                )}
            </Grid>
        </Box>
    );
};

export default PrevPost;
