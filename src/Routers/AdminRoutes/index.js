import React from 'react'
import { Routes, Route } from "react-router-dom";
import Layout from '../../Layouts/AdminLayout/Layout';

import Login from '../../Views/AdminViews/Auth/Login';
import ForgetPassword from '../../Views/AdminViews/Auth/ForgetPassword';
import Verification from '../../Views/AdminViews/Auth/Verification';
import SetPassword from '../../Views/AdminViews/Auth/SetPassword';
import Notification from '../../Views/AdminViews/Notification/Index';
import Profile from '../../Views/AdminViews/Profile/Profile';
import EditProfile from '../../Views/AdminViews/Profile/EditProfile';
import ChangePassword from '../../Views/AdminViews/Profile/ChangePassword';
import ErrorPage from '../../Views/AdminViews/ErrorPage/Index';
import Dashboard from '../../Views/AdminViews/Dashboard/Index';
import Students from '../../Views/AdminViews/Students/Index';
import StudentsDetails from '../../Views/AdminViews/Students/StudentsDetails';
import StudentsCourses from '../../Views/AdminViews/Students/StudentsCourses';
import StudentsCourseDetails from '../../Views/AdminViews/Students/StudentsCourseDetails';
import StudentsActivite from '../../Views/AdminViews/Students/StudentsActivite';
import StudentsAttendance from '../../Views/AdminViews/Students/StudentsAttendance';
import StudentsMealPlans from '../../Views/AdminViews/Students/StudentsMealPlan';
import StudentsMealDetails from '../../Views/AdminViews/Students/StudentsMealDetails';
import Courses from '../../Views/AdminViews/Courses/Index';
import CourseDetail from '../../Views/AdminViews/Courses/CourseDetail';
import CourseActivite from '../../Views/AdminViews/Courses/CourseActivite';
import CourseActiviteDetails from '../../Views/AdminViews/Courses/CourseActiviteDetails';
import CourseAttendance from '../../Views/AdminViews/Courses/CourseAttendance';
import CourseStudentListing from '../../Views/AdminViews/Courses/CourseStudentListing';
import CourseStudenDetails from '../../Views/AdminViews/Courses/CourseStudenDetails';
import AddCourse from '../../Views/AdminViews/Courses/AddCourse';
import EditCourse from '../../Views/AdminViews/Courses/EditCourse';
import Tutors from '../../Views/AdminViews/Tutors/Index';
import TutorDetails from '../../Views/AdminViews/Tutors/TutorDetails';
import TutorCourses from '../../Views/AdminViews/Tutors/TutorCourses';
import AddTutor from '../../Views/AdminViews/Tutors/AddTutor';
import Categories from '../../Views/AdminViews/Categories/Index';
import CategoryDetails from '../../Views/AdminViews/Categories/CategoryDetails';
import Payments from '../../Views/AdminViews/Payments/Index';
import Reports from '../../Views/AdminViews/Reports/Index';
import Queries from '../../Views/AdminViews/Queries/Index';
import QueryDetails from '../../Views/AdminViews/Queries/QueryDetails';
import NoticeBoard from '../../Views/AdminViews/NoticeBoard/Index';
import NoticeDetails from '../../Views/AdminViews/NoticeBoard/NoticeDetails';


const AdminRoutes = () => {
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

          <Route exact path="/students" element={<Students />} />
          <Route path="/students/student-details/:userId" element={<StudentsDetails />} />
          <Route path="/students/student-details/student-courses/:userId" element={<StudentsCourses />} />
          <Route path="/students/student-details/student-course-details/:userId" element={<StudentsCourseDetails />} />
          <Route path="/student-details/:userId/students-activite/" element={<StudentsActivite />} />
          <Route path="/student-details/:userId/students-attendance/" element={<StudentsAttendance />} />
          <Route path="/student-details/:userId/students-meal-plans/" element={<StudentsMealPlans />} />
          <Route path="/students/students-meal/:userId/students-meal-details/" element={<StudentsMealDetails />} />

          <Route exact path="/courses" element={<Courses />} />
          <Route exact path="/courses/add-course" element={<AddCourse />} />
          <Route exact path="/courses/edit-course" element={<EditCourse />} />
          <Route exact path="/courses/course-detail" element={<CourseDetail />} />
          <Route exact path="/courses/course-detail/course-activities/" element={<CourseActivite />} />
          <Route exact path="/courses/course-detail/course-activities/details/:userId" element={<CourseActiviteDetails />} />
          <Route exact path="/courses/course-detail/course-attendance" element={<CourseAttendance />} />
          <Route exact path="/courses/course-detail/course-listing" element={<CourseStudentListing />} />
          <Route exact path="/courses/course-detail/course-listing/course-content" element={<CourseStudenDetails />} />
          
          <Route exact path="/tutors" element={<Tutors />} />
          <Route exact path="/tutors/tutor-details/:userId" element={<TutorDetails />} />
          <Route exact path="/tutors/tutor-details/:userId/tutor-courses" element={<TutorCourses />} />
          <Route exact path="/tutors/add-tutor" element={<AddTutor />} />

          <Route exact path="/categories" element={<Categories />} />
          <Route exact path="/categories/category-details/:userId" element={ <CategoryDetails />} />

          <Route exact path="/payments" element={<Payments />} />
          <Route exact path="/reports" element={<Reports />} />
          <Route exact path="/queries" element={<Queries />} />
          <Route path="/queries/query-details/:userId" element={<QueryDetails />} />

          <Route exact path="/notice-board" element={<NoticeBoard />} />
          <Route exact path="/notice-board/notice-detail/:userId" element={<NoticeDetails />} />
          
      </Routes> 
    </>
  )
}

export default AdminRoutes; 