// App.jsx
import React, { useState, useEffect } from "react";

const styles = `
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
    sans-serif;
  background: #f5f7fb;
}

/* Main background */
.login-page-background {
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Blurry circles */
.blob {
  position: absolute;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  filter: blur(8px);
  opacity: 0.8;
}

.blob-blue {
  background: #cdeafe;
  top: 8%;
  left: 8%;
}

.blob-pink {
  background: #f8d7ff;
  top: 18%;
  right: 12%;
}

.blob-orange {
  background: #ffe1c2;
  bottom: 10%;
  left: 12%;
}

.blob-purple {
  background: #e1d3ff;
  bottom: 12%;
  right: 20%;
}

/* Card */
.login-card {
  position: relative;
  background: #ffffff;
  width: 360px;
  padding: 32px 32px 28px;
  border-radius: 18px;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.12);
  z-index: 1;
}

.icon-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 10px;
}

.icon-circle {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #eef4ff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lock-icon {
  font-size: 24px;
}

.title {
  text-align: center;
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 4px;
}

.subtitle {
  text-align: center;
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 24px;
}

/* Form */
.form-group {
  margin-bottom: 18px;
}

.label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

label {
  display: block;
  font-size: 13px;
  color: #374151;
  margin-bottom: 6px;
}

.forgot-link {
  font-size: 12px;
  color: #2563eb;
  text-decoration: none;
}

.forgot-link:hover {
  text-decoration: underline;
}

.input-field {
  width: 100%;
  padding: 9px 11px;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  background-color: #f9fafb;
}

.input-field::placeholder {
  color: #9ca3af;
  font-size: 13px;
}

.input-field:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.3);
  background-color: #ffffff;
}

.input-error {
  border-color: #ef4444 !important;
  box-shadow: 0 0 0 1px rgba(239, 68, 68, 0.25);
}

.error-message {
  display: block;
  margin-top: 4px;
  font-size: 11px;
  color: #ef4444;
  min-height: 14px;
}

/* Button */
.btn-primary {
  width: 100%;
  border: none;
  border-radius: 999px;
  padding: 10px 0;
  margin-top: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  background: linear-gradient(90deg, #2563eb, #7c3aed, #9333ea);
  color: #ffffff;
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.5);
  transition: transform 0.1s ease, box-shadow 0.1s ease, opacity 0.15s ease;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 22px rgba(37, 99, 235, 0.55);
}

.btn-primary:active {
  transform: translateY(0);
  box-shadow: 0 6px 14px rgba(37, 99, 235, 0.45);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Responsive */
@media (max-width: 480px) {
  .login-card {
    width: 90%;
    padding: 24px 20px 20px;
  }

  .blob {
    width: 160px;
    height: 160px;
  }
}
`;

function validateEmail(value) {
  const regex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!value) return "Email is required.";
  if (!regex.test(value)) return "Please enter a valid email address.";
  return "";
}

function validatePassword(value) {
  if (!value) return "Password is required.";
  if (value.length < 6) return "Password must be at least 6 characters.";
  return "";
}

const App = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });

  // inject the CSS once
  useEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.innerHTML = styles;
    document.head.appendChild(styleTag);
    return () => {
      document.head.removeChild(styleTag);
    };
  }, []);

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (field === "email") {
      setErrors((prev) => ({ ...prev, email: validateEmail(email.trim()) }));
    } else if (field === "password") {
      setErrors((prev) => ({
        ...prev,
        password: validatePassword(password.trim()),
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailError = validateEmail(email.trim());
    const passwordError = validatePassword(password.trim());

    setErrors({ email: emailError, password: passwordError });
    setTouched({ email: true, password: true });

    if (!emailError && !passwordError) {
      // replace with real login call
      alert("Login successful (front-end validation passed).");
    }
  };

  return (
    <div className="login-page-background">
      {/* Blurry circles */}
      <span className="blob blob-blue" />
      <span className="blob blob-pink" />
      <span className="blob blob-orange" />
      <span className="blob blob-purple" />

      {/* Card */}
      <div className="login-card">
        <div className="icon-wrapper">
          <div className="icon-circle">
            <span className="lock-icon" role="img" aria-label="lock">
              🔒
            </span>
          </div>
        </div>
        <h2 className="title">Welcome back</h2>
        <p className="subtitle">
          Enter your credentials to access your account
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              className={
                "input-field" +
                (touched.email && errors.email ? " input-error" : "")
              }
              id="email"
              type="email"
              placeholder="example@abc.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={handleBlur("email")}
            />
            <small className="error-message">
              {touched.email && errors.email}
            </small>
          </div>

          <div className="form-group">
            <div className="label-row">
              <label htmlFor="password">Password</label>
              <a href="#forgot" className="forgot-link">
                Forgot password?
              </a>
            </div>
            <input
              className={
                "input-field" +
                (touched.password && errors.password ? " input-error" : "")
              }
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={handleBlur("password")}
            />
            <small className="error-message">
              {touched.password && errors.password}
            </small>
          </div>

          <button type="submit" className="btn-primary">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default App;


// import React, { useState } from 'react';
// import { Container, Box, TextField, Button, Typography, Grid, Paper } from '@mui/material';
// import { initializeApp } from 'firebase/app';
// import { getDatabase, ref, set, get, child } from 'firebase/database';
// import emailjs from 'emailjs-com'; // Import EmailJS
// import Product  from './Prodcut.jsx';
// import { useNavigate } from 'react-router-dom';

// const firebaseConfig = {
//   databaseURL: 'https://edudocbc-default-rtdb.firebaseio.com/',
//   storageBucket: 'gs://edudocbc.firebasestorage.app',
// };

// const app = initializeApp(firebaseConfig);
// const database = getDatabase(app);

// function App() {
//   //const navigate = useNavigate();
//   const [isSignUp, setIsSignUp] = useState(false);
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     phone: '',
//     password: '', 
//     confirmPassword: ''
//   });
//   const [errors, setErrors] = useState({});

//   const validate = () => {
//     let tempErrors = {};
//     if (isSignUp && !formData.fullName) tempErrors.fullName = 'Full Name is required';
//     if (!formData.email) tempErrors.email = 'Email is required';
//     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) tempErrors.email = 'Invalid email format';
//     if (isSignUp && !formData.phone) tempErrors.phone = 'Phone Number is required';
//     else if (isSignUp && !/^\d{10}$/.test(formData.phone)) tempErrors.phone = 'Invalid phone number';
//     if (!formData.password) tempErrors.password = 'Password is required';
//     else if (formData.password.length < 6) tempErrors.password = 'Password must be at least 6 characters';
//     if (isSignUp && formData.password !== formData.confirmPassword) tempErrors.confirmPassword = 'Passwords do not match';
    
//     setErrors(tempErrors);
//     return Object.keys(tempErrors).length === 0;
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const sendEmail = (userEmail, userName) => {
//     emailjs.send('service_42qns1o', 'template_qj5kgnc', {
//       email: userEmail,
//       user_name: userName,
//       login_url: 'https://yourwebsite.com/login'
//     }, 'EHzJ_MdRSb7SAHCfN')
//     .then(() => {
//       alert('Email sent successfully');
//     })
//     .catch((error) => {
//       console.error('EmailJS Error:', error);
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (validate()) {
//       const userKey = formData.email.replace(/\./g, '_');
//       const userRef = ref(database, 'users/' + userKey);

//       if (isSignUp) {
//         set(userRef, {
//           fullName: formData.fullName,
//           email: formData.email,
//           phone: formData.phone,
//           password: formData.password,
//         }).then(() => {
//           sendEmail(formData.email, formData.fullName);
//           alert('Sign Up Successful');
//         }).catch((error) => {
//           alert('Error: ' + error.message);
//         });
//       } else {
//         get(child(ref(database), 'users/' + userKey)).then((snapshot) => {
//           if (snapshot.exists()) {
//             const userData = snapshot.val();
//             if (userData.password === formData.password) {
//               alert('Sign In Successful');
//               useNavigate('/Product')

//             } else {
//               alert('Invalid password');
//             }
//           } else {
//             alert('User not found');
//           }
//         }).catch((error) => {
//           alert('Error: ' + error.message);
//         });
//       }
//     }
//   };

//   return (
//     <Container maxWidth="sm">
//       <Paper elevation={6} sx={{ padding: 4, marginTop: 8, textAlign: 'center', borderRadius: 3 }}>
//         <Typography variant="h5" fontWeight="bold" color="primary">
//           {isSignUp ? 'Sign Up' : 'Sign In'}
//         </Typography>
//         <Box component="form" sx={{ mt: 3 }} onSubmit={handleSubmit}>
//           {isSignUp && (
//             <TextField 
//               fullWidth 
//               label="Full Name" 
//               margin="normal" 
//               variant="outlined" 
//               name="fullName"
//               value={formData.fullName} 
//               onChange={handleChange} 
//               error={!!errors.fullName} 
//               helperText={errors.fullName} 
//             />
//           )}
//           <TextField 
//             fullWidth 
//             label="Email Address" 
//             margin="normal" 
//             variant="outlined" 
//             type="email" 
//             name="email"
//             value={formData.email} 
//             onChange={handleChange} 
//             error={!!errors.email} 
//             helperText={errors.email} 
//           />
//           {isSignUp && (
//             <TextField 
//               fullWidth 
//               label="Phone Number" 
//               margin="normal" 
//               variant="outlined" 
//               type="tel" 
//               name="phone"
//               value={formData.phone} 
//               onChange={handleChange} 
//               error={!!errors.phone} 
//               helperText={errors.phone} 
//             />
//           )}
//           <TextField 
//             fullWidth 
//             label="Password" 
//             margin="normal" 
//             variant="outlined" 
//             type="password" 
//             name="password"
//             value={formData.password} 
//             onChange={handleChange} 
//             error={!!errors.password} 
//             helperText={errors.password} 
//           />
//           {isSignUp && (
//             <TextField 
//               fullWidth 
//               label="Confirm Password" 
//               margin="normal" 
//               variant="outlined" 
//               type="password" 
//               name="confirmPassword"
//               value={formData.confirmPassword} 
//               onChange={handleChange} 
//               error={!!errors.confirmPassword} 
//               helperText={errors.confirmPassword} 
//             />
//           )}
//           <Button fullWidth variant="contained" color="primary" sx={{ mt: 2 }} type="submit">
//             {isSignUp ? 'Sign Up' : 'Sign In'}
//           </Button>
//           <Grid container justifyContent="center" sx={{ mt: 2 }}>
//             <Typography variant="body2">
//               {isSignUp ? 'Already have an account?' : "Don't have an account?"} 
//               <Button color="secondary" onClick={() => setIsSignUp(!isSignUp)}>
//                 {isSignUp ? 'Sign In' : 'Sign Up'}
//               </Button>
//             </Typography>
//           </Grid>
//         </Box>
//       </Paper>
//     </Container>
//   );
// }

// export default App;
