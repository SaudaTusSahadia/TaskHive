import React, { use } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import Loader from '../components/common/Loader';

const PrivateRoute = ({children}) => {

    const { user, loading } = use(AuthContext);
    const location = useLocation()

    if(loading){
        return <Loader />
    }

    if(!user){
        return <Navigate to="/auth/signIn" state={location.pathname}></Navigate>
    }

    return children;
};

export default PrivateRoute;