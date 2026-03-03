import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import LoopIcon from '@mui/icons-material/Loop';
import { Box, Stack, Typography } from '@mui/material';
import api from '../../api/axios';

const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await api.get('me');
        setIsAuthenticated(true);
      } catch (err) {   
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  if (loading)
    return (
      <Box
        sx={{
          width: '100vw',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
          <LoopIcon
            sx={{
              fontSize: 60,
              color: 'primary.main',
              animation: 'spin 1s linear infinite',
              '@keyframes spin': {
                '0%': { transform: 'rotate(0deg)' },
                '100%': { transform: 'rotate(360deg)' }
              }
            }}
          />
          <Typography variant="h4">Loading...</Typography>
        </Stack>
      </Box>
    );
  return isAuthenticated ? children : <Navigate to="/login" replace />;
  // return children;
};
export default ProtectedRoute;