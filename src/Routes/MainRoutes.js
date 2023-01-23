import React from 'react'
import { Routes, Route } from "react-router-dom";
import Layout from '../Layout/Layout';
import Login from '../Views/Auth/Login';
import ForgetPassword from '../Views/Auth/ForgetPassword';
import Verification from '../Views/Auth/Verification';
import SetPassword from '../Views/Auth/SetPassword';
import Notification from '../Views/Notification/Index';
import Profile from '../Views/Profile/Profile';
import EditProfile from '../Views/Profile/EditProfile';
import ChangePassword from '../Views/Profile/ChangePassword';
import ErrorPage from '../Views/ErrorPage/Index';
import Dashboard from '../Views/Dashboard/Index';
import Students from '../Views/Students/Index';

const MainRoutes = () => {
  return (
    <>
     <Routes>
      
          <Route exact path="/" element={<Login />} />
          <Route exact path="/forgot-password" element={<ForgetPassword />} />
          <Route exact path="/verification" element={<Verification />} />
          <Route exact path="/set-password" element={<SetPassword />} />
          <Route path="*" element={<ErrorPage />} />
          
           {/*  ============================ Dashboard Pages ===============================   */}
          <Route exact path="/dashboard" element={
              <Layout>
                <Dashboard />
              </Layout>}
          />
          <Route exact path="/notification"
            element={
              <Layout>
                <Notification />
              </Layout>
            }
          />
          <Route exact path="/profile"element={
            <Layout>
              <Profile />
            </Layout>
            }
          />
          <Route exact path="/edit-profile" element={
            <Layout>
              <EditProfile />
            </Layout>
            }
          />
          <Route exact path="/change-password" element={
            <Layout>
              <ChangePassword />
            </Layout>
            }
          />
          <Route exact path="/students" element={
            <Layout>
              <Students />
            </Layout>
            }
          />
      </Routes> 


     {/*<Routes>

       <Route exact path="" element={
          <Layout>
            <Dashboard />
          </Layout>
          }
        />
        <Route path="*" element={<div>Error Page</div>} />
     </Routes> */}
     
      
      

      {/*
        <Route exact path="/" element={<LoginScreen />} />
        <Route exact path="/ForgotPassword" element={<ForgotPassword />} />
        <Route exact path="/Verification" element={<Verification />} />
        <Route exact path="/SetPassword" element={<SetPassword />} />
        <Route path="*" element={<ErrorPage />} /> */}

        {/*  ============================ Dashboard Pages ===============================   */}
        
        {/*
        
        <Route exact path="/user"
          element={
            <Layout>
              <User />
            </Layout>
          }
        />
        <Route exact path="/paymentLogs"
          element={
            <Layout>
              <PaymentLogs />
            </Layout>
          }
        />
        <Route exact path="/profile"
          element={
            <Layout>
              <MyProfile />
            </Layout>
          }
        />
        <Route exact path="/EditProfile"
          element={
            <Layout>
              <EditProfile />
            </Layout>
          }
        />
        <Route exact path="/changepassword"
          element={
            <Layout>
              <ChangePassword />
            </Layout>
          }
        />*/}
      
    </>
  )
}

export default MainRoutes; 