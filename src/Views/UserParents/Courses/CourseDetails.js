import {React, useEffect, useState} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faBook, faDownload, faMobile,  faNoteSticky,  faPlayCircle  } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { images } from "../../../Assets/Index";
import Layout from '../../../Layouts/UserLayout/Layout';
import { Container } from "react-bootstrap";
import {courseData} from './Data';

const CourseDetails = () => {
  const navigate = useNavigate()
  const {userId} = useParams()

  const [courseDetail, setCourseDetail] = useState({})

  useEffect(() =>{
    courseData.forEach((item) =>{
     if(userId == item.id){
      setCourseDetail(item)
     } 
    })

  })


return (
    <>
    <Layout>
      <section className="course-detail py-5 bg-white">
        <Container>
          <div className="row">
            <div className="col-lg-7 col-xl-8">
              <div className="page-title">
              <div className="row">
                <div className="col-12 col-sm-12 mb-3">
                  <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Course Details</h2>
                    <span className="cat-tag blue d-inline-block mt-3">{courseDetail.courseCategory}</span>
                </div>
              </div>
            </div>

              <div className="course-detail">
                <h2 className="fw-bold mb-3">{courseDetail.courseName}</h2>
                <div className="course-meta d-md-flex">
                  <div className="me-4 mb-2">
                    <h6 className="fw-regular mb-1">{courseDetail.lastUpdate}</h6>
                    <h5 className="fw-medium mb-0">Last Updated</h5>
                  </div>
                  {courseDetail.level ? (
                  <div className="me-4 mb-2">
                    <h6 className="fw-regular mb-1">Level</h6>
                    <h5 className="fw-medium mb-0">{courseDetail.level}</h5>
                  </div>  
                  ) : ''
                  }
                  {courseDetail.Students ? (
                    <div className="me-4 mb-2">
                      <h6 className="fw-regular mb-1">Students</h6>
                      <h5 className="fw-medium mb-0">{courseDetail.Students}</h5>
                    </div>
                  ) : ''
                  }
                  {courseDetail.Language ? (
                    <div className="me-0 mb-2">
                      <h6 className="fw-regular mb-1">Language</h6>
                      <h5 className="fw-medium mb-0">{courseDetail.Language}</h5>
                    </div>
                  ): ''}
                </div>
                <div className="course-overview my-3">
                  <img src={images.overviewBanner} alt="" />
                  <h3 className=" fw-bold mt-3 mb-1">Overview</h3>
                  <p>{courseDetail.courseDescription}</p>
                </div>
                <div className="course-outline-wrap">
                  <h3 className="fw-bold mb-3">Course Outline</h3>
                  <div className="outline mb-3 ms-2">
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
                  <div className="outline mb-3 ms-2">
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
                  <div className="outline mb-3 ms-2">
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
                  <div className=" mb-4">
                      <h3 className="d-flex align-items-center"><span>${courseDetail.price}</span></h3>
                      <h4>
                        <span className="text-decoration-line-through before-price">$445.000</span>
                        <span className="text-decoration-line-through discout">28% off</span>
                      </h4>
                  </div>
                  <div>
                    <Link to="/courses/course-purchase" className="btn btn-primary w-100">Purchase Course</Link>
                  </div>
                </div>
                <div className="course-list py-4 px-4">
                    <h4 className="mb-3">This Course Includes</h4>
                    <p><FontAwesomeIcon icon={faPlayCircle} /> 2 hours on demand video</p>
                    <p><FontAwesomeIcon icon={faBook} />1 Article</p>
                    <p><FontAwesomeIcon icon={faDownload} />50 downloadable sources</p>
                    <p><FontAwesomeIcon icon={faClock} />Full lifetime access</p>
                    <p><FontAwesomeIcon icon={faMobile} />Access on mobile</p>
                  </div>
                <div className="author border-bottom-0 py-4 px-4">
                  <h3 className="fw-bold mb-3">About the instructor</h3>
                  <div className="d-flex">
                    <img className="allign-slf-start" src={images.avatarImage} alt="" />
                    <div className="author-body align-self-center ms-3">
                      <h5 className="mb-1"><Link to="/courses/course-tutor">{courseDetail.authorName}</Link></h5>
                      <h6 className="mb-0">{courseDetail.authorDesignation}</h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </Layout>
    </>
  );
};

export default CourseDetails;