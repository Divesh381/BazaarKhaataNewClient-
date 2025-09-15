// import React, { useState } from 'react';
// import {Box,Button,Container,Grid,TextField,Typography,InputAdornment,Checkbox,FormControlLabel,Link,IconButton} from '@mui/material';
// import { Person, Lock,Visibility, VisibilityOff } from '@mui/icons-material';
// import { useNavigate } from 'react-router-dom';

// const Login = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const navigate = useNavigate();

//   const validUsername = 'student';
//   const validPassword = 'password123';

//   const handleLogin = (e) => {
//     e.preventDefault();
//     if (username === validUsername && password === validPassword) {
//       navigate('/dashboard');
//     } else {
//       setError('Invalid username or password.');
//     }
//   };
//   const togglePasswordVisibility = () => {
//     setShowPassword((prev) => !prev);
//   };


//   return (
//     <Box sx={{height: '100vh',background: 'linear-gradient(135deg, #5b2cfa, #fa709a)',display: 'flex',alignItems: 'center',justifyContent: 'center',fontFamily: 'sans-serif',}}>
//       <Box sx={{width: '750px',height: '400px',display: 'flex',borderRadius: '15px',boxShadow: 10,overflow: 'hidden',backgroundColor: 'white',}}>
//         {/* Left Panel */}
//         <Box sx={{ width: '50%',background: 'linear-gradient(135deg, #5b2cfa, #fa709a)',color: 'white',p: 4,display: 'flex',flexDirection: 'column',justifyContent: 'center',}}>
//           <Typography variant="h4" fontWeight="bold" gutterBottom>
//             Welcome to website
//           </Typography>
//           <Typography variant="body1">
//             Happy To Login
//           </Typography>
//         </Box>

//         {/* Right Panel - Login */}
//         <Box sx={{width: '50%',p: 4,display: 'flex',flexDirection: 'column',justifyContent: 'center', }}>
//           <Typography variant="h6" textAlign="center" gutterBottom>
//             USER LOGIN  
//           </Typography>
//           <form onSubmit={handleLogin}>
//             <TextField placeholder="Username" fullWidth variant="outlined" sx={{ mb: 2, width: '100%', '& .MuiOutlinedInput-root': { height: '40px',padding: '0 10px'} }} value={username} onChange={(e) => setUsername(e.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start"> <Person sx={{ fontSize: 20 }} /></InputAdornment>),}}/>

//             <TextField
//               placeholder="Password" fullWidth variant="outlined" type={showPassword ? 'text' : 'password'}
//              sx={{ mb: 2, width: '100%','& .MuiOutlinedInput-root': { height: '40px',padding: '0 10px'} }} value={password}onChange={(e) => setPassword(e.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start"><Lock sx={{ fontSize: 18 }}/></InputAdornment>),
//                 endAdornment: (
//                   <InputAdornment position="end">
//                     <IconButton onClick={togglePasswordVisibility} edge="end">
//                       {showPassword ? <Visibility sx={{ fontSize: 20 }}/> : <VisibilityOff sx={{ fontSize: 20 }} /> }
//                     </IconButton>
//                   </InputAdornment>
//                 ),}}/>
//             <Grid container alignItems="center" sh= {{padding: 0,marginTop: 1,}} justifyContent="space-between">
//               <FormControlLabel control={<Checkbox   sx={{ paddingRight: '2px' }} />} label={<span style={{ fontSize: '0.90rem' }}>Remember me</span>} sx={{ marginRight: 1 }} />
//               <Link href="#" underline="none" sx={{ fontSize: '0.90rem', padding: 0,marginLeft: 1,}}>
//                 Forgot password?
//               </Link>
//             </Grid>
//             {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
//             <Button type="submit" fullWidth variant="contained"
//               sx={{mt: 3, background: 'linear-gradient(135deg, #5b2cfa, #fa709a)',color: '#fff',fontWeight: 'bold',
//                 '&:hover': { background: 'linear-gradient(135deg, #4a20d5, #d9578c)',},}}>
//               LOGIN
//             </Button>
//           </form>
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default Login;

import React from "react";
import  { useState } from 'react';
import { Person, Lock,Visibility, VisibilityOff } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import {Box,TextField,Button,Typography,Checkbox,FormControlLabel,Divider,IconButton,InputAdornment,Grid,Link} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LoginImage from "../../assets/LoginImage.jpg"

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const validUsername = 'student';
  const validPassword = 'password123';

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === validUsername && password === validPassword) {
      navigate('/dashboard');
    } else {
      setError('Invalid username or password.');
    }
  };
  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };
   
  return (
    <Box sx={{minHeight: "100vh",bgcolor: "#fffdf6",display: "flex",alignItems: "center",justifyContent: "center",fontFamily: "sans-serif",}}>
     <Box sx={{width: "100%",maxWidth: "1000px",display: 'flex',}} >
      {/* <Box sx={{width: "100%",maxWidth: "1000px",display: "flex",alignItems: "center",justifyContent: "space-between",px: 4,py: 6,}}> */}
        {/* Left Illustration */}
        <Box sx={{flex: 1.8, display: { xs: "none", md: "flex" },justifyContent: "center",alignItems: "center",}}>
          <img src={LoginImage}alt="illustration" style={{width: "100%",height: "90%",objectFit: "contain",}}
          />
        </Box>

        {/* Right Form - Flat Style (NO Box Shadow / Border) */}
        <Box sx={{width: '30%',p: 7,display: 'flex',flexDirection: 'column',justifyContent: 'center',}}>
          <Typography variant="h5" fontWeight="bold" mb={1}>
            Welcome Back :)
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={4}>
          To keep connected with us please login with your personal
          information by email address and password 
        </Typography> 
         {/* <Typography variant="h6" textAlign="center" gutterBottom>
           USER LOGIN  
          </Typography> */}

          
          {/* <TextField fullWidth placeholder="Email Address"margin="normal"variant="standard"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <CheckCircleIcon sx={{ color: "green" }} />
                </InputAdornment>),}}/>

          
          <TextField fullWidth placeholder="Password"type="password" margin="normal"variant="standard"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon color="action" />
                </InputAdornment>
              ),
            }}
          />

          
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              my: 2,
            }}
          >
            <FormControlLabel control={<Checkbox />} label="Remember Me" />
            <Typography
              variant="body2"
              sx={{
                color: "primary.main",
                cursor: "pointer",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Forgot Password?
            </Typography>
          </Box>

         
          <Button
            fullWidth
            variant="contained"
            sx={{
              mb: 2,
              background: "#007bff",
              textTransform: "none",
              fontWeight: "bold",
              "&:hover": { background: "#0069d9" },
            }}
          >
            Login Now
          </Button>
          <Button
            fullWidth
            variant="outlined"
            sx={{ mb: 3, textTransform: "none", fontWeight: "bold" }}
          >
            Create Account
          </Button> */}
          
          <form onSubmit={handleLogin}>
            <TextField placeholder="Email Address" fullWidth variant="outlined" sx={{ mb: 2, width: '100%', '& .MuiOutlinedInput-root': { height: '40px',padding: '0 10px'} }} value={username} onChange={(e) => setUsername(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start"> <Person sx={{ fontSize: 20 }} /></InputAdornment>),}}/>

            <TextField
              placeholder="Password" fullWidth variant="outlined" type={showPassword ? 'text' : 'password'}
             sx={{ mb: 2, width: '100%','& .MuiOutlinedInput-root': { height: '40px',padding: '0 10px'} }} value={password}onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start"><Lock sx={{ fontSize: 18 }}/></InputAdornment>),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={togglePasswordVisibility} edge="end">
                      {showPassword ? <Visibility sx={{ fontSize: 20 }}/> : <VisibilityOff sx={{ fontSize: 20 }} /> }
                    </IconButton>
                  </InputAdornment>
                ),}}/>
            <Grid container alignItems="center" sh= {{padding: 0,marginTop: 1,}} justifyContent="space-between">
              <FormControlLabel control={<Checkbox   sx={{ paddingRight: '2px' }} />} label={<span style={{ fontSize: '0.90rem' }}>Remember me</span>} sx={{ marginRight: 1 }} />
              <Link href="#" underline="none" sx={{ fontSize: '0.90rem', padding: 0,marginLeft: 1,}}>
                Forgot password?
              </Link>
            </Grid>
            {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}

             <Button fullWidth variant="contained" sx={{ mb: 2, background: "#007bff", textTransform: "none", fontWeight: "bold", "&:hover": { background: "#0069d9" },}}>
            Login Now
          </Button>
          <Button fullWidth variant="outlined" sx={{ mb: 3, textTransform: "none", fontWeight: "bold" }}>
            Create Account
          </Button>
          </form>

          {/* Divider */}
          {/* <Divider sx={{ mb: 2 }}>Or you can join with</Divider> */}

          {/* Social Buttons */}
          {/* <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}> */}
            {/* <IconButton>
              <GoogleIcon sx={{ color: "#DB4437" }} />
            </IconButton> */}
            {/* <IconButton>
              <FacebookIcon sx={{ color: "#1877F2" }} />
            </IconButton>
            <IconButton>
              <TwitterIcon sx={{ color: "#1DA1F2" }} />
            </IconButton> */}
          {/* </Box> */}
        </Box>
      </Box>
    </Box>
  );
}

export default Login;