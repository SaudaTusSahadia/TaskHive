import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import BasicLayout from './layouts/BasicLayout.jsx';
import Home from './pages/Home/Home.jsx';
import AuthProvider from './RouterProvider/AuthProvider.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';
import Login from './pages/Auth/Login.jsx';
import Register from './pages/Auth/Register.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: BasicLayout,
    children: [
      {
        path: "/",
        Component: Home,
      }
    ]
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "/auth/login",
        Component: Login
      },
      {
        path: "/auth/register",
        Component: Register
      }
    ]
  }
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
