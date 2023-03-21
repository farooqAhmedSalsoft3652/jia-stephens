import {React} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faDownload, faMobile, faPencil, faPlayCircle  } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import Layout from '../../../Layouts/AdminLayout/Layout'
import { images } from "../../../Assets/Index";
import './index.css'
import MainButton from "../../../Components/Buttons/MainButton";

const CourseDetail = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

  
return (
    <>
    <Layout>
      <section className="course-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4 d-flex">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Course Details</h2>
              <div className="status ms-auto">
                <span className="status-tag yellow-tag">Inprogress</span>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-7 col-xl-8">
            <div className="course-detail">
              <h2 className="fw-bold mb-3">Learn Arts & Crafts with fun</h2>
              <div className="course-meta d-md-flex">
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
          <div className="col-lg-5 col-xl-4">
            <div className="card card-price p-0s">
              <div className="price py-4 px-4">
                <div className="d-flex mb-4">
                  <div className="flex-grow-1">
                    <h3 className="d-flex align-items-center"><span>$220,400</span></h3>
                    <h4>
                      <span className="text-decoration-line-through before-price">$445.000</span>
                      <span className="text-decoration-line-through discout">28% off</span>
                    </h4>
                  </div>
                  <div className="flex-shrink-0">
                    <Link to="/courses/edit-course" className="btn edit ms-auto">
                      <FontAwesomeIcon icon={faPencil} />
                    </Link>
                  </div>
                </div>
                <div>
                  <Link to="/courses/course-detail/course-attendance" className="btn btn-primary w-100">View Attendance</Link>
                </div>
                <div className="mt-3">
                  <Link className="btn btn-secondary w-100">Start Live Stream</Link>
                </div>
              </div>
              <div className="course-list py-4 px-4">
                  <h4 className="mb-3">This Course Includes</h4>
                  <p><FontAwesomeIcon icon={faPlayCircle} /> 2 hours on demand video</p>
                  <p><FontAwesomeIcon icon={faPlayCircle} />1 Article</p>
                  <p><FontAwesomeIcon icon={faDownload} />50 downloadable sources</p>
                  <p><FontAwesomeIcon icon={faClock} />Full lifetime access</p>
                  <p><FontAwesomeIcon icon={faMobile} />Access on mobile</p>
                </div>
              <div className="author py-4 px-4">
                <h3 className="fw-bold mb-4">About the instructor</h3>
                <div className="d-flex">
                  <img className="allign-slf-start" src={images.avatarImage} alt="" />
                  <div className="author-body align-self-center ms-3">
                    <h5 className="mb-1">Founder of academy</h5>
                    <h6 className="mb-0">Dr. Soman Jumakir</h6>
                  </div>
                  
                </div>
              </div>
              <div className="links text-center py-3 px-3">
                <div className="row">
                  <div className="col-12 col-sm-6 col-lg-6 col-xl-3  mt-2">
                    <Link to={`/courses/course-detail/course-activities/`}>
                    
                      <img src={images.computerIcon} alt="" />
                      <h6 className="fw-regular mt-1 mb-0">Activities</h6>
                    </Link>
                  </div>
                  <div className="col-12 col-sm-6 col-lg-6 col-xl-3  mt-2">
                    <Link to={`/courses/course-detail/course-listing`}>
                      <img src={images.diagramIcon} alt="" />
                      <h6 className="fw-regular mt-1 mb-0">Enrolled Students</h6>
                    </Link>
                  </div>
                  <div className="col-12 col-sm-6 col-lg-6 col-xl-3  mt-2">
                    <Link to={`/student-details/${userId}/students-meal-plans/`}>
                      <img src={images.diagramIcon} alt="" />
                      <h6 className="fw-regular mt-1 mb-0">Meal Plan</h6>
                    </Link>
                  </div>
                  <div className="col-12 col-sm-6 col-lg-6 col-xl-3  mt-2">
                    <Link to="#/">
                      <img src={images.videoIcon} alt="" />
                      <h6 className="fw-regular mt-1 mb-0">Videos</h6>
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

export default CourseDetail;