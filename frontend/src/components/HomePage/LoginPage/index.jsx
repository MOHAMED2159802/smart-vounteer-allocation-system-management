import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import IconButton from '@mui/material/IconButton';
import axios from 'axios';
import volunteer from "../../../../image.png";
import { Visibility, VisibilityOff } from '@mui/icons-material';
import Snackbar from "@mui/material/Snackbar";
import { Alert } from "@mui/material";


const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            alert("Please fill in both fields.");
            return;
        }

        try {
            const response = await axios.post("http://localhost:5000/", { email, password });
            let token = response.data.accessToken;
            if (token) {
                localStorage.setItem("accessTokenForVolunteer", token);
                window.location.reload();
            }
        } catch (error) {
            console.error('Error during login:', error);
            setShowSuccessMessage(true); 
        }
    };

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '100vh',
                padding: '20px',
                backgroundColor: '#f5f5f5',
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    maxWidth: '400px',
                    backgroundColor: '#fff',
                    padding: '20px',
                    borderRadius: '8px',
                    boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
                }}
            >
                <div style={{ display: "flex", justifyContent: "center", margin: "10px 0px" }}>
                    <img
                        style={{ width: "90px", height: "90px", textAlign: "center", borderRadius: "20%" }}
                        src={volunteer}
                        alt="Volunteer"
                    />
                </div>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <TextField
                        autoComplete="off"
                        label="Email"
                        variant="outlined"
                        type="email"
                        fullWidth
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <TextField
                        autoComplete="off"
                        label="Password"
                        variant="outlined"
                        type={showPassword ? "text" : "password"}
                        fullWidth
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        InputProps={{
                            endAdornment: (
                                <IconButton
                                    onClick={() => setShowPassword(!showPassword)}
                                    edge="end"
                                >
                                    {!showPassword ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                            ),
                        }}
                    />
                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: '#1976d2',
                            '&:hover': { backgroundColor: '#115293' },
                            marginTop: '16px',
                        }}
                        fullWidth
                        onClick={handleSubmit}
                    >
                        Login
                    </Button>
                </Box>
                <Typography variant="body2" sx={{ textAlign: 'center', marginTop: '20px', fontFamily: "Poppins" }}>
                    Don't have an account?{' '}
                    <Link href="/signup" underline="hover" sx={{ fontWeight: 'bold', fontFamily: "Poppins" }}>
                        Create an Account
                    </Link>
                </Typography>
            </Box>
            <Snackbar
                open={showSuccessMessage}
                autoHideDuration={3000}
                onClose={() => setShowSuccessMessage(false)}
                >
                <Alert
                    onClose={() => setShowSuccessMessage(false)}
                    severity="error"
                    sx={{ width: "100%" }}
                >
                    Incorrect email or password.
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default LoginPage;
