import React from 'react'
import { Routes, Route } from "react-router-dom";
import Layout from '../Layout/Layout';
import Login from '../Views/Auth/Login';
import Dashboard from '../Views/Dashboard/Index';
import Notification from '../Views/Notification/Index';



const MainRoutes = () => {
  return (
    <>
     <Routes>
      
          <Route exact path="/" element={<Login />} />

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