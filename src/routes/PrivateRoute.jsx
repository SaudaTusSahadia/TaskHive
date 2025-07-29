import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import Loader from '../pages/Others/Loader';

const PrivateRoute = ({ children, role }) => {
  const { user, loading } = useContext(AuthContext);
  console.log(user)
  const location = useLocation();

  if (loading) {
    return <Loader />;
  }
    if ( user.role !== role) {
    // Optional: redirect based on user role
    return <Navigate to="/" replace />;
  }


  if (!user) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }


  return children;
};

export default PrivateRoute;
