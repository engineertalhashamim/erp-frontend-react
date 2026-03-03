import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';
import Slide from '@mui/material/Slide';

import { hideSnakBar } from '../../store/slices/snackbarSlice.js';

// ✅ Slide from right side
const SlideTransition = (props) => {
  return <Slide {...props} direction="left" />;
};

const GlobalSnackbar = () => {
  const dispatch = useDispatch();
  const { open, message, severity } = useSelector((state) => state.snackbar);

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') return;
    dispatch(hideSnakBar());
  };

  React.useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        dispatch(hideSnakBar());
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [open, dispatch]);

  return (
    <Snackbar
      open={open}
      autoHideDuration={4000}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      TransitionComponent={SlideTransition}
      TransitionProps={{ timeout: 400 }} // smooth timing
    >
      <MuiAlert elevation={6} variant="filled" severity={severity} onClose={handleClose} sx={{ minWidth: 300 }}>
        {message}
      </MuiAlert>
    </Snackbar>
  );
};

export default GlobalSnackbar;
