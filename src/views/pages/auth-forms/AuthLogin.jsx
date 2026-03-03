import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import React from 'react';

// material-ui
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// project imports
import AnimateButton from 'ui-component/extended/AnimateButton';
import CustomFormControl from 'ui-component/extended/Form/CustomFormControl';

// assets
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

import { useNavigate } from 'react-router-dom';
import { setError, setLoading, setLoggedInUser, clearError } from '../../../store/slices/userSlice.js';

import { useDispatch, useSelector } from 'react-redux';
import { showSnackbar } from 'store/slices/snackbarSlice.js';
import api from '../../../api/axios.js';

// import { inputStyle } from 'assets/scss/components/formStyles.js';
import { inputStyle } from '../../../assets/scss/components/formStyles.js';
import { loginButtonStyle } from 'assets/scss/components/buttonStyle.js';

// ===============================|| JWT - LOGIN ||=============================== //

export default function AuthLogin() {
  const [checked, setChecked] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const { error, loading, usersArr } = useSelector((state) => state.user);

  const [userForm, setUserForm] = useState({
    identifier: '',
    password: ''
  });

  const handleChanged = (e) => {
    dispatch(clearError());
    const { name, value } = e.target;
    setUserForm({
      ...userForm,
      [name]: value
    });
  };
  const editModaVar = false;
  const navigate = useNavigate();

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const userDataSubmit = async (e) => {
    e.preventDefault();
    dispatch(setLoading(true));
    console.log('test 1aaa');

    try {
      // LOGIN API
      const res = await api.post('login', userForm);

      console.log('Login Response:', res.data);

      const { user, token } = res.data;

      // TOKEN SAVE
      localStorage.setItem('token', token);

      // USER SAVE REDUX
      dispatch(setLoggedInUser(user));

      dispatch(
        showSnackbar({
          message: `Login successful`,
          severity: 'success'
        })
      );

      // REDIRECT
      navigate('/');
    } catch (err) {
      console.log('check list..', err);
      const backendErrors = err.response?.data?.errors || {};

      // Laravel errors → Redux format
      const formattedErrors = Object.keys(backendErrors).reduce((acc, key) => {
        acc[key] = backendErrors[key][0];
        return acc;
      }, {});
      console.log('formattedErrors is..', formattedErrors);
      dispatch(setError(formattedErrors));
      dispatch(
        showSnackbar({
          message: err.response?.data?.message || 'Invalid Credentials',
          severity: 'error'
        })
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <>
      <form onSubmit={userDataSubmit}>
        <CustomFormControl fullWidth error={!!error?.identifier}>
          <InputLabel>Email Address / Username</InputLabel>

          <OutlinedInput
            sx={{
              ...inputStyle
            }}
            type="text"
            value={userForm.identifier}
            name="identifier"
            onChange={handleChanged}
          />

          {error?.identifier && (
            <Typography variant="caption" color="red">
              {error.identifier}
            </Typography>
          )}
        </CustomFormControl>

        <CustomFormControl fullWidth error={!!error?.password}>
          <InputLabel htmlFor="outlined-adornment-password-login">Password</InputLabel>
          <OutlinedInput
            type={showPassword ? 'text' : 'password'}
            value={userForm.password}
            name="password"
            onChange={handleChanged}
            sx={{
              ...inputStyle
            }}
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end"
                  size="large"
                >
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            }
            label="Password"
          />
          {error?.password && (
            <Typography variant="caption" color="red">
              {error?.password}
            </Typography>
          )}
        </CustomFormControl>

        <Grid container sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <Grid>
            <FormControlLabel
              control={<Checkbox checked={checked} onChange={(event) => setChecked(event.target.checked)} name="checked" color="primary" />}
              label="Keep me logged in"
            />
          </Grid>
          <Grid>
            <Typography variant="subtitle1" component={Link} to="#!" sx={{ textDecoration: 'none', color: '#4527a0' }}>
              Forgot Password?
            </Typography>
          </Grid>
        </Grid>
        <Box sx={{ mt: 2 }}>
          <AnimateButton>
            <Button color="secondary" fullWidth size="large" type="submit" variant="contained" sx={{ ...loginButtonStyle }}>
              LOGIN
            </Button>
          </AnimateButton>
        </Box>
      </form>
    </>
  );
}
