import React, { useState, useEffect } from "react";
import axios from "axios";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";
import Tooltip from "@mui/material/Tooltip";
import Button from "@mui/material/Button";
import { formatDistanceToNow } from "date-fns";
import Banner from "./banner.png";
import SendIcon from '@mui/icons-material/Send';
import { Snackbar, Alert } from "@mui/material";
import { jwtDecode } from "jwt-decode";


const Post = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.post("http://localhost:5000/volunteer/post", []);
        setPosts(res.data.posts.reverse());
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, []);

  const handleSendRequest = async (id) => {
    const token = localStorage.getItem("accessTokenForVolunteer");
    if (!token) {
      console.error("No access token found");
      return;
    }
    const user = jwtDecode(token);
    const res = await axios.post("http://localhost:5000/volunteer/sendRequests", [id, user]);
    setMessage(res.data.message);
    setShowSuccessMessage(!showSuccessMessage);
  }

  const isFutureDate = (postDate) => {
    const currentDate = new Date();
    return postDate > currentDate;
  };

  const parseDate = (dateString) => {
    return new Date(dateString.split("/").reverse().join("/"));
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
        <CircularProgress />
      </Box>
    );
  }

  const formatDate = (date) => {
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: true,
    };
    const formattedDate = new Date(date).toLocaleString('en-US', options);
    return formattedDate;
  };

  return (
    <Box sx={{ p: 4 }}>
      {
        posts.length > 0 && (
          <Typography style={{ fontFamily: "Poppins" }} variant="h4" gutterBottom>POSTS</Typography>
        )
      }
      <Grid style={{ display: "flex", flexWrap: "wrap",justifyContent:"space-around"}} container spacing={3}>
        {posts.length > 0 ? (
          posts.map((post) => {
            const postDate = parseDate(post.date);
            const isFuture = isFutureDate(postDate);

            return (
              <Grid item xs={12} sm={6} md={4} key={post._id} >
                <Card sx={{minWidth:350, maxWidth: 350, mx: "auto", position: "relative", backgroundColor: !isFuture ? "#f0f0f0" : "white" }}>
                  <CardMedia
                    component="img"
                    alt="Post Image"
                    height="140"
                    image={Banner}
                  />
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      <Avatar sx={{ bgcolor: "primary.main", mr: 2 }}>
                        {post.organizationName?.[0]}
                      </Avatar>
                      <Typography style={{ fontFamily: "Poppins" }} variant="h6">
                        {post.organizationName}
                      </Typography>
                    </Box>
                    <Typography
                      style={{ fontFamily: "Poppins" }}
                      variant="subtitle1"
                      color="text.secondary"
                      gutterBottom
                    >
                      {post.date} | {post.startTime} - {post.endTime}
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
                    <Typography
                      style={{ fontFamily: "Poppins" }}
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
                      Role: {post.role}
                    </Typography>
                    <Typography
                      style={{ fontFamily: "Poppins" }}
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
                      <strong>createAt : {formatDate(post.createdAt)}</strong>
                    </Typography>
                    <Typography
                      style={{ fontFamily: "Poppins" }}
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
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
                  <Tooltip title={isFuture ? "Not yet to start" : "Completed"} >
                    <Box
                      sx={{
                        position: "absolute",
                        top: 10,
                        left: 10,
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        backgroundColor: isFuture ? "green" : "red",
                        boxShadow: "0 0 5px rgba(0, 0, 0, 0.2)",
                      }}
                    />
                  </Tooltip>
                  <div style={{ display: "flex", alignItems: "center", position: "relative", left: "5px" }}>
                    <Button onClick={() => handleSendRequest(post._id)} disabled={!isFuture} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>Apply <SendIcon style={{ padding: "4px" }} /> </Button>
                  </div>
                </Card>
              </Grid>
            );
          })
        ) : (
          <Typography>No data found</Typography>
        )}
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
            {message}
          </Alert>
        </Snackbar>
      </Grid>
    </Box>
  );
};

export default Post;
