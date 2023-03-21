import { useEffect } from "react";
import {React, useState} from "react";
import {Link, useNavigate, useParams } from "react-router-dom";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Layout from '../../../Layouts/AdminLayout/Layout'
import { tutorData } from "./Data/data";
import './index.css'


const TutorDetails = () => { 
    
    const navigate = useNavigate()
    
    const {userId} = useParams()

    const [tutor, settutor] = useState({})

    useEffect(() =>{
        tutorData.forEach(item => {
           if(userId == item.id){
            settutor(item);
           } 
        });

    })
   return (
    <>
    <Layout>
      <section className="tutor-detail-page">
          <div className="page-title mb-0">
              <div className="row">
                  <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center d-flex">
                      <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Tutor Details</h2>
                      <div className="toggle-status ms-auto align-self-center">
                        Active 
                        <label className="switch">
                            <input type="checkbox" checked />
                            <span className="slider round"></span>
                        </label>
                      </div>
                  </div>
              </div>
          </div>
          <div className="row">
            <div className="detail-block media d-block mt-3">
              <div className="media-left flex-shrink-0 mb-5 mb-lg-0">
                <div className="profile-img text-center m-auto m-md-0">
                  <img src={require('../../../Assets/images/profile-avatar.png')}alt="avatar" className="img-fluid ml-0" />
                </div>
              </div>
              <div className="media-body flex-grow-1 ps-0 mt-3">
                <div className="row">
                  <div className="col-lg-11 col-xl-11 col-xxl-8">
                    <div className="row mb-4">
                      <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex"> 
                        <label for="" className="me-2">Registered on:</label>
                        <p>{tutor.registered}</p>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-12">
                        <h5 className="fw-bold mb-3">Parent Information</h5>
                      </div>
                      <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex mb-2"> 
                        <label for="" className="me-2">Full Name:</label>
                        <p>{tutor.parentName}</p>
                      </div>
                      <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex mb-2"> 
                        <label for="" className="me-2">Email:</label>
                        <p>{tutor.email}</p>
                      </div>
                      <div className="col-12 col-lg-10 col-xl-6 col-xxl-10 lablename d-flex mb-2"> 
                        <label for="" className="me-2">Description:</label>
                        <p>{tutor.description}</p>
                      </div>
                      <div className="col-12 mt-4">
                      {/* to={`/${tutor.id}/tutor-courses`} */}
                        <Link className="btn btn-primary" to={`/tutors/tutor-details/${tutor.id}/tutor-courses/`}>View Courses</Link>
                        {/* <MainButton
                            btnType="button"
                            btnClass="btn-primary"
                            btnText="View Courses"
                            onClick={() => navigate('/')}
                          />   */}
                      </div>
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

export default TutorDetails;