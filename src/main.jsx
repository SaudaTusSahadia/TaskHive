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
import DashboardLayout from './layouts/DashboardLayout.jsx';
import MySubmissions from './pages/Dashboard/Worker/MySubmissions.jsx';
import TaskList from './pages/Dashboard/Worker/TaskList.jsx';
import Withdrawals from './pages/Dashboard/Worker/Withdrawals.jsx';
import WorkerHome from './pages/Dashboard/Worker/WorkerHome.jsx';
import TaskDetails from './pages/Dashboard/Worker/TaskDetails.jsx';
import AddTasks from './pages/Dashboard/Buyer/AddTask.jsx';
import MyTasks from './pages/Dashboard/Buyer/MyTasks.jsx';
import BuyerHome from './pages/Dashboard/Buyer/BuyerHome.jsx';
import PurchaseCoin from './pages/Dashboard/Buyer/PurchaseCoins.jsx';
import PaymentHistory from './pages/Dashboard/Buyer/PaymentHistory.jsx';
import TaskReview from './pages/Dashboard/Buyer/TaskReview.jsx';
import AdminHome from './pages/Dashboard/Admin/AdminHome.jsx';
import ManageTasks from './pages/Dashboard/Admin/ManageTasks.jsx';
import ManageUsers from './pages/Dashboard/Admin/ManageUsers.jsx';
import WithdrawRequests from './pages/Dashboard/Admin/WithdrawRequests.jsx';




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
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [

      // Admin routes
      { path: "adminhome", element: <AdminHome /> },
      { path: "managetasks", element: <ManageTasks /> },
      { path: "manageusers", element: <ManageUsers /> },
      { path: "withdrawrequests", element: <WithdrawRequests /> },

      // Worker routes
      { path: "mysubmissions", element: <MySubmissions /> },
      { path: "tasklist", element: <TaskList /> },
      { path: "withdrawals", element: <Withdrawals /> },
      { path: "workerhome", element: <WorkerHome /> },
      { path: "taskdetails", element: <TaskDetails /> },

      // Buyer routes
      { path: "buyerhome", element: <BuyerHome /> },
      { path: "addtasks", element: <AddTasks /> },
      { path: "mytasks", element: <MyTasks /> },
      { path: "purchase", element: <PurchaseCoin /> },
      { path: "paymenthistory", element: <PaymentHistory /> },
      { path: "taskreview", element: <TaskReview /> },
    ],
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
