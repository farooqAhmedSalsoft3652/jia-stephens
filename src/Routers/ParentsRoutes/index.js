import { Route, Routes } from "react-router-dom";
// import User from "../../User/Views";
// import Courses from "../../User/Views/Courses";
// import '../../../src/Assets/css/UserStyles.css';


import Home from '../../Views/UserParents/Home'
import CoursesUser from '../../Views/UserParents/Courses'
import CourseDetails from '../../Views/UserParents/Courses/CourseDetails'
import CoursePurchase from '../../Views/UserParents/Courses/CoursePurchase'
import CourseTutor from '../../Views/UserParents/Courses/CourseTutor'
import Faq from '../../Views/UserParents/Faq'
import AboutUs from '../../Views/UserParents/AboutUs'
import ContactUs from '../../Views/UserParents/ContactUs'

import UserLogin from '../../Views/UserParents/Auth/Login'
import UserForgetPassword from '../../Views/UserParents/Auth/ForgetPassword'
import UserVerification from '../../Views/UserParents/Auth/Verification'
import UserSetPassword from '../../Views/UserParents/Auth/SetPassword'

import Signup from '../../Views/UserParents/Auth/SignUp'
import LmsDashboard from "../../Views/UserParents/Lms/Dashboard";
import LmsAttendance from "../../Views/UserParents/Lms/Dashboard/attendance";
import LmsActivities from "../../Views/UserParents/Lms/Dashboard/activities";
import LmsNoticeBoard from "../../Views/UserParents/Lms/Dashboard/noticeBoard";
import LmsNoticeDetails from "../../Views/UserParents/Lms/Dashboard/NoticeDetails";
import LmsIncidentRepo from "../../Views/UserParents/Lms/Dashboard/incidentReports";
import LmsIncidentRepoDetails from "../../Views/UserParents/Lms/Dashboard/incidentReportsDetails";


import LmsNotification from "../../Views/UserParents/Lms/Notifications";
import LmsPayments from "../../Views/UserParents/Lms/Payments/Index";
import LmsProfile from "../../Views/UserParents/Lms/Profile/Profile";
import LmsProfileEdit from "../../Views/UserParents/Lms/Profile/EditProfile";
import LmsChangePassword from "../../Views/UserParents/Lms/Profile/ChangePassword";
import LiveStream from "../../Views/UserParents/Lms/LiveStream";
import LiveStreamView from "../../Views/UserParents/Lms/LiveStream/liveStreamView";
import LiveStreamJoin from "../../Views/UserParents/Lms/LiveStream/liveStreamJoin";
import LmsMyProgress from "../../Views/UserParents/Lms/MyProgress";
import LmsCourses from "../../Views/UserParents/Lms/Courses/Index";
import LmsCourseDetail from "../../Views/UserParents/Lms/Courses/CourseDetail";
import LmsCourseActivite from "../../Views/UserParents/Lms/Courses/CourseActivite";
import LmsCourseAttendance from "../../Views/UserParents/Lms/Courses/CourseAttendance";
import LmsCourseProgress from "../../Views/UserParents/Lms/Courses/CourseProgress";
import LmsCourseContent from "../../Views/UserParents/Lms/Courses/CourseContent";

import ErrorPage from "../../Views/AdminViews/ErrorPage/Index";




const ParentsRoutes = () => {
    return (
      <>
       <Routes>
            <Route exact path="/" element={<Home />}/> 
            <Route exact path="/course" element={<CoursesUser />}/> 
            <Route exact path="/courses/course-details/:userId" element={<CourseDetails />}/> 
            <Route exact path="/courses/course-purchase" element={<CoursePurchase />} />
            <Route exact path="/courses/course-tutor" element={<CourseTutor />} />
            <Route exact path="/faq" element={<Faq />}/> 
            <Route exact path="/about-us" element={<AboutUs />}/> 
            <Route exact path="/contact-us" element={<ContactUs />}/> 

            <Route exact path="/user-login" element={<UserLogin />} />
            <Route exact path="/user-forgot-password" element={<UserForgetPassword />} />
            <Route exact path="/user-verification" element={<UserVerification />} />
            <Route exact path="/user-set-password" element={<UserSetPassword />} />
            <Route exact path="/signup" element={<Signup />} />

            {/* LMS Routes */}
            <Route exact path="/lms/dashboard" element={<LmsDashboard />} />
            <Route exact path="/lms/attendance" element={<LmsAttendance />} />
            <Route exact path="/lms/activities" element={<LmsActivities />} />
            <Route exact path="/lms/notice-board" element={<LmsNoticeBoard />} />
            <Route exact path="/lms/notice-board/notice-detail/:userId" element={<LmsNoticeDetails />} />
            <Route exact path="/lms/incident-reports" element={<LmsIncidentRepo />} />
            <Route exact path="/lms/incident-reports/report-details/:userId" element={<LmsIncidentRepoDetails />} />

            <Route exact path="/lms/progress" element={<LmsMyProgress />} />

            <Route exact path="/lms/courses" element={<LmsCourses />} />
            <Route exact path="/lms/courses/course-details/:userId" element={<LmsCourseDetail />} />
            <Route exact path="/lms/courses/course-activities" element={<LmsCourseActivite />} />
            <Route exact path="/lms/courses/course-attendance" element={<LmsCourseAttendance />} />
            <Route exact path="/lms/courses/course-progress" element={<LmsCourseProgress />} />
            <Route exact path="/lms/courses/course-content" element={<LmsCourseContent />} />


            <Route exact path="/lms/payments" element={<LmsPayments />} />
            <Route exact path="/lms/profile"element={<LmsProfile />} />
            <Route exact path="/lms/profile/edit-profile" element={<LmsProfileEdit />} />
            <Route exact path="/lms/profile/change-password" element={<LmsChangePassword />} />
            <Route exact path="/lms/live-stream" element={<LiveStream />} />
            <Route exact path="/lms/live-stream/stream-view/:streamId" element={<LiveStreamView />} />
            <Route exact path="/lms/live-stream/stream-join" element={<LiveStreamJoin />} />
            <Route exact path="/lms/notification" element={<LmsNotification />} />
            {/* <Route exact path="/lms/notification" element={<LmsNotification />} /> */}
            <Route path="*" element={<ErrorPage /> } />            
        </Routes>
        </>
    )
}
export default ParentsRoutes;