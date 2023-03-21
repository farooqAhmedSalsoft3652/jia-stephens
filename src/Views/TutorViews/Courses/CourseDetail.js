import {React, useEffect, useState} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faDownload, faMobile, faPencil, faPlayCircle  } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { CustomModal } from '../../../Components/Modal';
import { images } from "../../../Assets/Index";
import TutorLayout from '../../../Layouts/TutorLayout/Layout';
import { coursesData } from "./Data/data";
import './styles.css'
import { Col } from "react-bootstrap";


const CourseDetail1 = () => {
  
  const [reportModal, setReportModal] = useState(false);
  const [reportModalFields, setreportModalFields] = useState(false);
  // Modal Show Action
  const showModal = (e) => {
    e.preventDefault()
    setReportModal (true)
  }

  // Modal Close Action
  const hideModal = () => {
    setReportModal (false)
    setreportModalFields(false)
  }
  // Modal On Success Action
  const onConfirm = (e) => {
    e.preventDefault()
    setReportModal(false)
    setreportModalFields(true)
    // navigate(`/lms/live-stream/`)
  }


  const navigate = useNavigate()
  const {userId} = useParams()
console.log(userId)

  useEffect(() =>{
    coursesData.forEach((item) =>{
     if(userId == item.id){
      setCourseDetail(item)
     } 
    })

  })
  const [courseDetail, setCourseDetail] = useState({})
 
return (
    <>
    <TutorLayout>
      <section className="course-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4 d-lg-flex">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Course Details</h2>
              <div className="status ms-auto mt-2 mt-lg-0">
                <span className="status-tag yellow-tag">Inprogress</span>
              </div>
            </div>
            <Col className="mt-3 mb-3 mb-lg-4">
              <span className="cat-tag blue d-inline-block">{courseDetail.courseCategory}</span>
            </Col>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-7 col-xl-8">
            <div className="course-detail">
              <h2 className="fw-bold mb-3">{courseDetail.courseName}</h2>
              <div className="course-meta d-md-flex">
                {courseDetail.lastUpdate && (
                  <div className="me-4 mb-2">
                    <h6 className="fw-regular mb-1">{courseDetail.lastUpdate}</h6>
                    <h5 className="fw-medium mb-0">Last Updated</h5>
                  </div>
                )}
                  {courseDetail.level && (
                  <div className="me-4 mb-2">
                    <h6 className="fw-regular mb-1">Level</h6>
                    <h5 className="fw-medium mb-0">{courseDetail.level}</h5>
                  </div>  
                  )}
                  {courseDetail.students && (
                    <div className="me-4 mb-2">
                      <h6 className="fw-regular mb-1">Students</h6>
                      <h5 className="fw-medium mb-0">{courseDetail.students}</h5>
                    </div>
                  )}
                  {courseDetail.language && (
                    <div className="me-0 mb-2">
                      <h6 className="fw-regular mb-1">Language</h6>
                      <h5 className="fw-medium mb-0">{courseDetail.language}</h5>
                    </div>
                  )}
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
                </div>
                <div className="mt-1">
                <Link to="/courses/course-content" className="btn btn-blue w-100 px-0">View Content</Link>
                </div>
                <div className="mt-3">
                    <Link to="/courses/course-detail/course-attendance" className="btn btn-primary w-100">View Attendance</Link>
                </div>
                <div className="mt-3">
                    <Link to="/lms/live-stream" className="btn btn-secondary w-100">Start Live Stream</Link>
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
                    <Link to={`/meal-plans/`}>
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

            {/* <div className="card card-progress p-3">
              <h3 className="fw-bold">Progress</h3>
              <div className="progress mb-3 mt-3">
                <div className="progress-bar"></div>
                <span className="progress-text">100%</span>
              </div>
              <div className="mt-1">
                <Link to="/lms/courses/course-content" className="btn btn-primary w-100 px-0">View Content</Link>
              </div>
              <div className="mt-3">
                  <Link to="/lms/live-stream" className="btn btn-secondary w-100">View Attendance</Link>
              </div>
              <div className="mt-3">
                  <Link to="/lms/live-stream" className="btn btn-secondary w-100">Start Live Stream</Link>
              </div>

              

              <div className="links mt-4 text-center">
                <div className="row">
                  <div className="col-12 col-lg-6 col-xl-3  mt-2">
                    <Link to={`/lms/courses/course-activities`}>
                    
                      <img src={images.computerIcon} alt="" />
                      <h6 className="fw-regular mt-1 mb-0">Activities</h6>
                    </Link>
                  </div>
                  <div className="col-12 col-lg-6 col-xl-3  mt-2">
                    <Link to={`/lms/courses/course-attendance`}>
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
                    <Link to="/lms/courses/course-progress">
                      <img src={images.diagramIcon} alt="" />
                      <h6 className="fw-regular mt-1 mb-0">Progress</h6>
                    </Link>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>
      {/* Report Modal  */}
      <CustomModal
        show={reportModal}
        onHide={hideModal}

        onConfirm={onConfirm}
        title="Report Incident"
        text='Are you sure you wish to report incident?'
        />

      <CustomModal
        show={reportModalFields}
        onHide={hideModal}>
          <h2>123</h2>
      </CustomModal>
    </TutorLayout>
    </>
  );
};

export default CourseDetail1;