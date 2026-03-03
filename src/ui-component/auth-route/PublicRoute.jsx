import { Navigate } from 'react-router';
import api from '../../api/axios';
import React, { useEffect, useState } from 'react';

const PublicRoute = ({ children }) => {
  const token = localStorage.getItem('token'); //instent check
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        await api.get('me');
      } catch {
        localStorage.removeItem('token');
      } finally {
        setVerified(true);
      }
    };
    if (token) {
      verifyUser();
    } else {
      setVerified(true);
    }
  }, [token]);

  // instant redirect (no delay)
  if (token) {
    return <Navigate to="/" replace />;
  }

  // wait silently for verification
  if (!verified) return null;

  return children;
};

export default PublicRoute;
