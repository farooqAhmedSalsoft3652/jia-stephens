import {React, useState, useEffect} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faCheck, faClock, faEllipsisV, faEye } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar'
import { images } from "../../../../Assets/Index";
import './styles.css'

const LmsCourseContent = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

  
return (
    <>
    <LayoutSidebar>
      <section className="course-content-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-3 mb-lg-4">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Course Content</h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-7 col-xl-8">
            <div className="course-detail">
              <div className="course-overview my-lg-3">
                <img src={images.videoBanner} alt="" className="img-fluid w-100" />
                <h3 className=" fw-bold mt-3 mb-1">Overview</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia eaque suscipit, nostrum veniam quos asperiores magni officiis libero, impedit consectetur officia. Ea quas veniam quos, officiis magni atque culpa numquam.</p>
              </div>
              <div className="course-outline-wrap">
                <h3 className="fw-bold mb-3">Course Outline</h3>
                <div className="outline mb-3">
                  <h4 className="fw-medium">Week 1</h4>
                  <div className="border-left d-block d-lg-flex px-3 py-3">
                    <img src={images.overviewThumb} alt="" className="flex-shrink-0 me-3 align-self-start" />
                    <div className="outline-info mt-3 mt-lg-0">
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
                  <div className="border-left d-block d-lg-flex px-3 py-3">
                    <img src={images.overviewThumb} alt="" className="flex-shrink-0 me-3 align-self-start" />
                    <div className="outline-info mt-3 mt-lg-0">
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
                  <div className="border-left d-block d-lg-flex px-3 py-3">
                    <img src={images.overviewThumb} alt="" className="flex-shrink-0 me-3 align-self-start" />
                    <div className="outline-info mt-3 mt-lg-0">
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
            <div className="card card-video p-0s">      
              <h3 className="mb-3">Videos</h3>
              <div className="videos-list">
                <div className="list d-flex">
                  <img src={images.videoThumb} alt="" className="align-self-start" />
                  <div className="video-info align-self-center ms-3">
                    <h5 className="mb-1">Arts & Crafts</h5>
                    <p className="mb-0">12 jan 2022  -  30 jan 2022</p>
                  </div>
                </div>
                <div className="list d-flex">
                  <img src={images.videoThumb} alt="" className="align-self-start" />
                  <div className="video-info align-self-center ms-3">
                    <h5 className="mb-1">Arts & Crafts</h5>
                    <p className="mb-0">12 jan 2022  -  30 jan 2022</p>
                  </div>
                </div>
                <div className="list d-flex">
                  <img src={images.videoThumb} alt="" className="align-self-start" />
                  <div className="video-info align-self-center ms-3">
                    <h5 className="mb-1">Arts & Crafts</h5>
                    <p className="mb-0">12 jan 2022  -  30 jan 2022</p>
                  </div>
                </div>
                <div className="list d-flex">
                  <img src={images.videoThumb} alt="" className="align-self-start" />
                  <div className="video-info align-self-center ms-3">
                    <h5 className="mb-1">Arts & Crafts</h5>
                    <p className="mb-0">12 jan 2022  -  30 jan 2022</p>
                  </div>
                </div>
                <div className="list d-flex">
                  <img src={images.videoThumb} alt="" className="align-self-start" />
                  <div className="video-info align-self-center ms-3">
                    <h5 className="mb-1">Arts & Crafts</h5>
                    <p className="mb-0">12 jan 2022  -  30 jan 2022</p>
                  </div>
                </div>
                <div className="list d-flex">
                  <img src={images.videoThumb} alt="" className="align-self-start" />
                  <div className="video-info align-self-center ms-3">
                    <h5 className="mb-1">Arts & Crafts</h5>
                    <p className="mb-0">12 jan 2022  -  30 jan 2022</p>
                  </div>
                </div>
                <div className="list d-flex">
                  <img src={images.videoThumb} alt="" className="align-self-start" />
                  <div className="video-info align-self-center ms-3">
                    <h5 className="mb-1">Arts & Crafts</h5>
                    <p className="mb-0">12 jan 2022  -  30 jan 2022</p>
                  </div>
                </div>
                <div className="list d-flex">
                  <img src={images.videoThumb} alt="" className="align-self-start" />
                  <div className="video-info align-self-center ms-3">
                    <h5 className="mb-1">Arts & Crafts</h5>
                    <p className="mb-0">12 jan 2022  -  30 jan 2022</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LayoutSidebar>
    </>
  );
};

export default LmsCourseContent;