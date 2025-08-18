import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import BasicLayout from "./layouts/BasicLayout.jsx";
import Home from "./pages/Home/Home.jsx";
import AuthProvider from "./RouterProvider/AuthProvider.jsx";
import AuthLayout from "./layouts/AuthLayout.jsx";
import Login from "./pages/Auth/Login.jsx";
import Register from "./pages/Auth/Register.jsx";
import DashboardLayout from "./layouts/DashboardLayout.jsx";
import MySubmissions from "./pages/Dashboard/Worker/MySubmissions.jsx";
import TaskList from "./pages/Dashboard/Worker/TaskList.jsx";
import Withdrawals from "./pages/Dashboard/Worker/Withdrawals.jsx";
import WorkerHome from "./pages/Dashboard/Worker/WorkerHome.jsx";
import TaskDetails from "./pages/Dashboard/Worker/TaskDetails.jsx";
import AddTasks from "./pages/Dashboard/Buyer/AddTask.jsx";
import MyTasks from "./pages/Dashboard/Buyer/MyTasks.jsx";
import BuyerHome from "./pages/Dashboard/Buyer/BuyerHome.jsx";
import PurchaseCoin from "./pages/Dashboard/Buyer/PurchaseCoins.jsx";
import PaymentHistory from "./pages/Dashboard/Buyer/PaymentHistory.jsx";
import TaskReview from "./pages/Dashboard/Buyer/TaskReview.jsx";
import AdminHome from "./pages/Dashboard/Admin/AdminHome.jsx";
import ManageTasks from "./pages/Dashboard/Admin/ManageTasks.jsx";
import ManageUsers from "./pages/Dashboard/Admin/ManageUsers.jsx";
// import WithdrawRequests from "./pages/Dashboard/Admin/WithdrawRequests.jsx";
import PrivateRoute from "./routes/PrivateRoute.jsx";
import { ToastContainer } from "react-toastify";
import FAQ from "./pages/Others/FAQ.jsx";
import AboutUs from "./pages/Others/AboutUs.jsx";
import UpdateProfile from "./pages/Auth/UpdateProfile.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: BasicLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/faq",
        Component: FAQ,
      },
      {
        path: "/about",
        Component: AboutUs,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      //  Admin routes
      {
        path: "adminhome",
        element: (
          <PrivateRoute role="admin">
            <AdminHome />
          </PrivateRoute>
        ),
      },
      {
        path: "managetask",
        element: (
          <PrivateRoute role="admin">
            <ManageTasks />
          </PrivateRoute>
        ),
      },
      {
        path: "manageusers",
        element: (
          <PrivateRoute role="admin">
            <ManageUsers />
          </PrivateRoute>
        ),
      },
      {
        path: "updateProfile",
        element: (
          <PrivateRoute role="admin">
            <UpdateProfile />
          </PrivateRoute>
        ),
      },
      // {
      //   path: "withdrawrequests",
      //   element: (
      //     <PrivateRoute role="admin">
      //       <WithdrawRequests />
      //     </PrivateRoute>
      //   ),
      // },

      //  Worker routes
      {
        index: true,
        element: (
          <PrivateRoute role="worker">
            <WorkerHome />
          </PrivateRoute>
        ),
      },
      {
        path: "mysubmissions",
        element: (
          <PrivateRoute role="worker">
            <MySubmissions />
          </PrivateRoute>
        ),
      },
      {
        path: "tasklist",
        element: (
          <PrivateRoute role="worker">
            <TaskList />
          </PrivateRoute>
        ),
      },
      {
        path: "withdrawals",
        element: (
          <PrivateRoute role="worker">
            <Withdrawals />
          </PrivateRoute>
        ),
      },
      {
        path: "taskdetails/:taskId",
        element: (
          <PrivateRoute role="worker">
            <TaskDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "updateProfile",
        element: (
          <PrivateRoute role="worker">
            <UpdateProfile />
          </PrivateRoute>
        ),
      },

      //  Buyer routes
      {
        path: "buyerhome",
        element: (
          <PrivateRoute role="buyer">
            <BuyerHome />
          </PrivateRoute>
        ),
      },
      {
        path: "addtasks",
        element: (
          <PrivateRoute role="buyer">
            <AddTasks />
          </PrivateRoute>
        ),
      },
      {
        path: "mytasks",
        element: (
          <PrivateRoute role="buyer">
            <MyTasks />
          </PrivateRoute>
        ),
      },
      {
        path: "purchase",
        element: (
          <PrivateRoute role="buyer">
            <PurchaseCoin />
          </PrivateRoute>
        ),
      },
      {
        path: "paymenthistory",
        element: (
          <PrivateRoute role="buyer">
            <PaymentHistory />
          </PrivateRoute>
        ),
      },
      {
        path: "taskreview",
        element: (
          <PrivateRoute role="buyer">
            <TaskReview />
          </PrivateRoute>
        ),
      },
            {
        path: "updateProfile",
        element: (
          <PrivateRoute role="buyer">
            <UpdateProfile />
          </PrivateRoute>
        ),
      },
    ],
  },

  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "/auth/login",
        Component: Login,
      },
      {
        path: "/auth/register",
        Component: Register,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
  </StrictMode>
);
