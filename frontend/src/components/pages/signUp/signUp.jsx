import React, { useState } from 'react';
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Visibility, VisibilityOff } from '@mui/icons-material';

const SignUp = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [type, setType] = useState('');
  const [password, setPassword] = useState('');
  const [organizationID, setOrganizationID] = useState('');
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const regexPatterns = {
    name: /^[a-zA-Z\s]+$/,
    age: /^[1-9][0-9]?$/,
    phoneNumber: /^\d{10}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === 'name') setName(value);
    if (name === 'age') setAge(value);
    if (name === 'phoneNumber') setPhoneNumber(value);
    if (name === 'address') setAddress(value);
    if (name === 'email') setEmail(value);
    if (name === 'password') setPassword(value);
    if (name === 'organizationID') setOrganizationID(value);

    if (regexPatterns[name] && !regexPatterns[name].test(value)) {
      setErrors({ ...errors, [name]: `Invalid ${name} format` });
    } else {
      const updatedErrors = { ...errors };
      delete updatedErrors[name];
      setErrors(updatedErrors);
    }
  };

  const handleTypeChange = (e) => {
    setType(e.target.value);
    setErrors({});
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const isFormValid = () => {
    const areFieldsFilled =
      type === 'volunteer'
        ? [name, age, phoneNumber, address, email, password].every((field) => field.trim() !== '')
        : [name, organizationID, phoneNumber, address, email, password].every((field) => field.trim() !== '');
    const hasNoErrors = Object.keys(errors).length === 0;
    return areFieldsFilled && hasNoErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isFormValid()) {
      try {
        const data = type === 'organization'
          ? { organizationName: name, organizationID, phoneNumber, address, email, password, type }
          : { name, age, phoneNumber, address, email, password, type };
        console.log(data,type);

        await axios.post("http://localhost:5000/addUser", data);
        setTimeout(() => navigate("/"), 500);
      } catch (error) {
        console.error(error);
      }
    } else {
      alert('Please correct the errors and fill all fields.');
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px', backgroundColor: '#f5f5f5' }}>
      <Box sx={{ width: '100%', maxWidth: '400px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)' }}>
        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <TextField
              select
              label="Type"
              variant="outlined"
              fullWidth
              name="type"
              value={type}
              onChange={handleTypeChange}
              autoComplete="off"
            >
              <MenuItem value="volunteer">Volunteer</MenuItem>
              <MenuItem value="organization">Organization</MenuItem>
            </TextField>

            {type === 'organization' && (
              <>
                <TextField
                  label="Organization Name"
                  variant="outlined"
                  fullWidth
                  name="name"
                  value={name}
                  onChange={handleInputChange}
                  error={!!errors.name}
                  helperText={errors.name || ''}
                  autoComplete="off"
                />
                <TextField
                  label="Organization ID"
                  variant="outlined"
                  fullWidth
                  name="organizationID"
                  value={organizationID}
                  onChange={handleInputChange}
                  error={!!errors.organizationID}
                  helperText={errors.organizationID || ''}
                  autoComplete="off"
                />
              </>
            )}

            {type === 'volunteer' && (
              <>
                <TextField
                  label="Name"
                  variant="outlined"
                  fullWidth
                  name="name"
                  value={name}
                  onChange={handleInputChange}
                  error={!!errors.name}
                  helperText={errors.name || ''}
                  autoComplete="off"
                />
                <TextField
                  label="Age"
                  variant="outlined"
                  type="number"
                  fullWidth
                  name="age"
                  value={age}
                  onChange={handleInputChange}
                  error={!!errors.age}
                  helperText={errors.age || ''}
                  autoComplete="off"
                />
              </>
            )}

            <TextField
              label="Phone number"
              variant="outlined"
              type="tel"
              fullWidth
              name="phoneNumber"
              value={phoneNumber}
              onChange={handleInputChange}
              error={!!errors.phoneNumber}
              helperText={errors.phoneNumber || ''}
              autoComplete="off"
            />
            <TextField
              label="Address"
              variant="outlined"
              multiline
              rows={2}
              fullWidth
              name="address"
              value={address}
              onChange={handleInputChange}
              autoComplete="off"
            />
            <TextField
              label="Email"
              variant="outlined"
              type="email"
              fullWidth
              name="email"
              value={email}
              onChange={handleInputChange}
              error={!!errors.email}
              helperText={errors.email || ''}
              autoComplete="off"
            />
            <TextField
              label="Password"
              variant="outlined"
              type={showPassword ? 'text' : 'password'}
              fullWidth
              name="password"
              value={password}
              onChange={handleInputChange}
              error={!!errors.password}
              helperText={errors.password || ''}
              autoComplete="off"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                    >
                      {showPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: isFormValid() ? '#1976d2' : '#c7c7c7',
                '&:hover': { backgroundColor: isFormValid() ? '#115293' : '#c7c7c7' },
                marginTop: '16px',
              }}

              disabled={
                type === 'volunteer'
                  ? !(name && age && phoneNumber && address && email && password)
                  : !(name && organizationID && phoneNumber && address && email && password)
              }
              fullWidth
            >
              Sign Up
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
}

export default SignUp;
