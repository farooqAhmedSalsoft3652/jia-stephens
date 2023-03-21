import {React} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft  } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import Layout from '../../../Layouts/AdminLayout/Layout'
import { images } from "../../../Assets/Index";
import './index.css'

const StudentsCourseDetails = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

  
return (
    <>
    <Layout>
      <section className="students-course-detail-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Student Course Details</h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-8">
            <div className="course-detail">
              <h2 className="fw-bold mb-3">Learn Arts & Crafts with fun</h2>
              <div className="course-meta d-flex">
                <div className="me-3 mb-2">
                  <h6 className="fw-regular mb-1">Aug 2022</h6>
                  <h5 className="fw-medium mb-0">Last Updated</h5>
                </div>
                <div className="me-3 mb-2">
                  <h6 className="fw-regular mb-1">Level</h6>
                  <h5 className="fw-medium mb-0">Advance</h5>
                </div>
                <div className="me-3 mb-2">
                  <h6 className="fw-regular mb-1">Students</h6>
                  <h5 className="fw-medium mb-0">150,568</h5>
                </div>
                <div className="me-0 mb-2">
                  <h6 className="fw-regular mb-1">Language</h6>
                  <h5 className="fw-medium mb-0">English</h5>
                </div>
              </div>
              <div className="course-overview my-3">
                <img src={images.overviewBanner} alt="" />
                <h3 className=" fw-bold mt-3 mb-1">Overview</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia eaque suscipit, nostrum veniam quos asperiores magni officiis libero, impedit consectetur officia. Ea quas veniam quos, officiis magni atque culpa numquam.</p>
              </div>
              <div className="course-outline-wrap">
                <h3 className="fw-bold mb-3">Course Outline</h3>
                <div className="outline mb-3">
                  <h4 className="fw-medium">Week 1</h4>
                  <div className="border-left d-flex px-3 py-3">
                    <img src={images.overviewThumb} alt="" className="flex-shrink-0 me-3 align-self-start" />
                    <div className="outline-info">
                      <h5 className="fw-bold">Introduction with Brief Overview</h5>
                      <div className="mt-2 mt-md-3">
                        <h6 className="fw-regular mb-1">Introduction</h6>
                        <div className="d-flex justify-content-between">
                        <p className="me-3"><FontAwesomeIcon icon={faClock} className="me-1" /> 02:00 PM - 06:00 PM</p>
                        <p>20 Jan, 2022</p>
                        </div>
                      </div>
                      <div className="mt-2 mt-md-3">
                        <h6 className="fw-regular mb-1">Brief</h6>
                        <div className="d-flex justify-content-between">
                        <p className="me-3"><FontAwesomeIcon icon={faClock} className="me-1" /> 02:00 PM - 06:00 PM</p>
                        <p>20 Jan, 2022</p>
                        </div>
                      </div>
                      <div className="mt-2 mt-md-3">
                        <h6 className="fw-regular mb-1">Definition</h6>
                        <div className="d-flex justify-content-between">
                        <p className="me-3"><FontAwesomeIcon icon={faClock} className="me-1" /> 02:00 PM - 06:00 PM</p>
                        <p>20 Jan, 2022</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="outline mb-3">
                  <h4 className="fw-medium">Week 2</h4>
                  <div className="border-left d-flex px-3 py-3">
                    <img src={images.overviewThumb} alt="" className="flex-shrink-0 me-3 align-self-start" />
                    <div className="outline-info">
                      <h5 className="fw-bold">Introduction with Brief Overview</h5>
                      <div className="mt-2 mt-md-3">
                        <h6 className="fw-regular mb-1">Introduction</h6>
                        <div className="d-flex justify-content-between">
                        <p className="me-3"><FontAwesomeIcon icon={faClock} className="me-1" /> 02:00 PM - 06:00 PM</p>
                        <p>20 Jan, 2022</p>
                        </div>
                      </div>
                      <div className="mt-2 mt-md-3">
                        <h6 className="fw-regular mb-1">Brief</h6>
                        <div className="d-flex justify-content-between">
                        <p className="me-3"><FontAwesomeIcon icon={faClock} className="me-1" /> 02:00 PM - 06:00 PM</p>
                        <p>20 Jan, 2022</p>
                        </div>
                      </div>
                      <div className="mt-2 mt-md-3">
                        <h6 className="fw-regular mb-1">Definition</h6>
                        <div className="d-flex justify-content-between">
                        <p className="me-3"><FontAwesomeIcon icon={faClock} className="me-1" /> 02:00 PM - 06:00 PM</p>
                        <p>20 Jan, 2022</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="outline mb-3">
                  <h4 className="fw-medium">Week 3</h4>
                  <div className="border-left d-flex px-3 py-3">
                    <img src={images.overviewThumb} alt="" className="flex-shrink-0 me-3 align-self-start" />
                    <div className="outline-info">
                      <h5 className="fw-bold">Introduction with Brief Overview</h5>
                      <div className="mt-2 mt-md-3">
                        <h6 className="fw-regular mb-1">Introduction</h6>
                        <div className="d-flex justify-content-between">
                        <p className="me-3"><FontAwesomeIcon icon={faClock} className="me-1" /> 02:00 PM - 06:00 PM</p>
                        <p>20 Jan, 2022</p>
                        </div>
                      </div>
                      <div className="mt-2 mt-md-3">
                        <h6 className="fw-regular mb-1">Brief</h6>
                        <div className="d-flex justify-content-between">
                        <p className="me-3"><FontAwesomeIcon icon={faClock} className="me-1" /> 02:00 PM - 06:00 PM</p>
                        <p>20 Jan, 2022</p>
                        </div>
                      </div>
                      <div className="mt-2 mt-md-3">
                        <h6 className="fw-regular mb-1">Definition</h6>
                        <div className="d-flex justify-content-between">
                        <p className="me-3"><FontAwesomeIcon icon={faClock} className="me-1" /> 02:00 PM - 06:00 PM</p>
                        <p>20 Jan, 2022</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="card card-progress p-3">
              <h3 className="fw-bold">Progress</h3>
              <div className="progress mb-3 mt-3">
                <div className="progress-bar"></div>
                <span className="progress-text">100%</span>
              </div>
              <Link to="/courses/course-detail/course-listing/course-content" className="btn btn-primary w-100 px-0">View Course Content</Link>
              <div className="links mt-3 text-center">
                <div className="row">
                  <div className="col-12 col-lg-6 col-xl-3  mt-2">
                    <Link to={`/student-details/${userId}/students-activite/`}>
                    
                      <img src={images.computerIcon} alt="" />
                      <h6 className="fw-regular mt-1 mb-0">Activities</h6>
                    </Link>
                  </div>
                  <div className="col-12 col-lg-6 col-xl-3  mt-2">
                    <Link to={`/student-details/${userId}/students-attendance/`}>
                      <img src={images.diagramIcon} alt="" />
                      <h6 className="fw-regular mt-1 mb-0">Attendance</h6>
                    </Link>
                  </div>
                  <div className="col-12 col-lg-6 col-xl-3  mt-2">
                    <Link to={`/student-details/${userId}/students-meal-plans/`}>
                      <img src={images.documentIcon} alt="" />
                      <h6 className="fw-regular mt-1 mb-0">Meal Plan</h6>
                    </Link>
                  </div>
                  <div className="col-12 col-lg-6 col-xl-3  mt-2">
                    <Link to="#/">
                      <img src={images.diagramIcon} alt="" />
                      <h6 className="fw-regular mt-1 mb-0">Progress</h6>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default StudentsCourseDetails;