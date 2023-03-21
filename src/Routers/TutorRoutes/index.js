import React from 'react'
import { Routes, Route } from "react-router-dom";

import Login from '../../Views/TutorViews/Auth/Login';
import ForgetPassword from '../../Views/TutorViews/Auth/ForgetPassword';
import Verification from '../../Views/TutorViews/Auth/Verification';
import SetPassword from '../../Views/TutorViews/Auth/SetPassword';
import Notification from '../../Views/TutorViews/Notification/Index';
import Profile from '../../Views/TutorViews/Profile/Profile';
import EditProfile from '../../Views/TutorViews/Profile/EditProfile';
import ChangePassword from '../../Views/TutorViews/Profile/ChangePassword';
import ErrorPage from '../../Views/TutorViews/ErrorPage/Index';
import Dashboard from '../../Views/TutorViews/Dashboard/Index';

import NoticeBoard from '../../Views/TutorViews/NoticeBoard/Index';
import AddNotice from '../../Views/TutorViews/NoticeBoard/AddNotice';
import NoticeDetails from '../../Views/TutorViews/NoticeBoard/NoticeDetails';


import Courses from '../../Views/TutorViews/Courses/Index';
import CourseDetail from '../../Views/TutorViews/Courses/CourseDetail';
import CourseContent from '../../Views/TutorViews/Courses/CourseContent';
import CourseStudentListing from '../../Views/TutorViews/Courses/CourseStudentListing';
import CourseStudentListingView from '../../Views/TutorViews/Courses/CourseStudentListingView';
import CourseAttendance from '../../Views/TutorViews/Courses/CourseAttendance';
import CourseActivite from '../../Views/TutorViews/Courses/CourseActivite';
import CourseActiviteDetails from '../../Views/TutorViews/Courses/CourseActiviteDetails';

// import CourseStudenDetails from '../../Views/TutorViews/Courses/CourseStudenDetails';
// import AddCourse from '../../Views/TutorViews/Courses/AddCourse';
// import EditCourse from '../../Views/TutorViews/Courses/EditCourse';


import MealPlan from '../../Views/TutorViews/MealPlans/Index';
import AddMealPlan from '../../Views/TutorViews/MealPlans/AddMealPlan';
import EditMealPlan from '../../Views/TutorViews/MealPlans/EditMealPlan';
import MealDetails from '../../Views/TutorViews/MealPlans/MealDetails';

import ContactUs from '../../Views/TutorViews/ContactUs/Index';

import Reports from '../../Views/TutorViews/Reports/Index';

import LiveStream from "../../Views/TutorViews/LiveStream";
import LiveStreamView from "../../Views/TutorViews/LiveStream/liveStreamView";
import LiveStreamJoin from "../../Views/TutorViews/LiveStream/liveStreamJoin";



const TutorRoutes = () => {
  return (
    <>
     <Routes>
      
           {/*  ============================ Dashboard Pages ===============================   */}
          <Route exact path="/" element={<Login />} />
          <Route exact path="/forgot-password" element={<ForgetPassword />} />
          <Route exact path="/verification" element={<Verification />} />
          <Route exact path="/set-password" element={<SetPassword />} />
          <Route path="*" element={<ErrorPage /> } />
          <Route exact path="/dashboard" element={<Dashboard />}/>
          <Route exact path="/notification" element={<Notification />} />

          <Route exact path="/profile"element={<Profile />} />
          <Route exact path="/edit-profile" element={<EditProfile />} />
          <Route exact path="/change-password" element={<ChangePassword />} />

          <Route exact path="/notice-board" element={<NoticeBoard />} />
          <Route exact path="/notice-board/add-notice" element={<AddNotice />} />
          <Route exact path="/notice-board/notice-detail/:userId" element={<NoticeDetails />} />

          <Route exact path="/meal-plans/" element={<MealPlan />} />
          <Route exact path="/meal-plans/add-meal-plan" element={<AddMealPlan />} />
          <Route exact path="/meal-plans/edit-meal-plan/:userId" element={<EditMealPlan />} />
          <Route path="/meal-plans/meal-details/:userId" element={<MealDetails />} />

          <Route path="/contact-us" element={<ContactUs />} />

          <Route exact path="/reports" element={<Reports />} />

          <Route exact path="/live-stream" element={<LiveStream />} />
          <Route exact path="/live-stream/stream-join/:streamId" element={<LiveStreamJoin />} />


          <Route exact path="/courses" element={<Courses />} />
          <Route exact path="/courses/course-details/:userId" element={<CourseDetail />} />
          <Route exact path="/courses/course-content" element={<CourseContent />} />
          <Route exact path="/courses/course-detail/course-listing" element={<CourseStudentListing />} />
          <Route exact path="/courses/course-detail/course-listing/vide-details" element={<CourseStudentListingView />} />
          <Route exact path="/courses/course-detail/course-attendance" element={<CourseAttendance />} />
          <Route exact path="/courses/course-detail/course-activities/" element={<CourseActivite />} />
          <Route exact path="/courses/course-detail/course-activities/details/:userId" element={<CourseActiviteDetails />} />
          
      </Routes> 
    </>
  )
}

export default TutorRoutes; 