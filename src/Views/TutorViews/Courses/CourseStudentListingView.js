import {React, useState, useEffect} from "react";
import { Dropdown } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faCheck, faEllipsisV, faEye } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import TutorLayout from '../../../Layouts/TutorLayout/Layout'
import { CourseStudentData } from "./Data/data";


const CourseStudentListing = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

  const [studentData, setStudentData] = useState([])


  useEffect(() => {
    CourseStudentData.forEach(item => {
      if (item.id === userId){
        setStudentData(item)
      }
    });
  })
  console.log("date",studentData)

  const tableHeader = [
    "S.No.",
    "Student Name",
    "Email",
    "Purchased On",
    "Action",
];

  
return (
    <>
    <TutorLayout>
    <section className="students-details-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Students Details</h2>
              <div className="toggle-status ms-auto align-self-center mt-2 mt-md-0">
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
            <div className="media-left flex-shrink-0 mb-3 mb-lg-0">
              <div className="profile-img m-md-0">
              <img src={require('../../../Assets/images/profile-avatar.png')}alt="avatar" className="img-fluid ml-0" />
              </div>
            </div>
            <div className="media-body flex-grow-1 ps-0 mt-3">
              <div className="row">
                <div className="col-lg-11 col-xl-11 col-xxl-8">
                  <div className="row mb-4">
                    <div className="col-12 lablename d-flex"> 
                      <label for="" className="me-2">Registered on:</label>
                      <p>mm/dd/yyyy</p>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-12">
                      <h5 className="fw-bold mb-3">Parent Information</h5>
                    </div>
                    <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex mb-2"> 
                      <label for="" className="me-2">Full Name:</label>
                      <p>Jessica Robbin</p>
                    </div>
                    <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex mb-2"> 
                      <label for="" className="me-2">Email:</label>
                      <p>jessica ake@sample.com</p>
                    </div>
                    <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex mb-2"> 
                      <label for="" className="me-2">Phone Number:</label>
                      <p>0000-000-0000000</p>
                    </div>
                    <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex mb-2"> 
                      <label for="" className="me-2">Location:</label>
                      <p>Alton Prescott</p>
                    </div>
                    <hr className="my-2 my-lg-4" />
                  </div>
    
                  <div className="row">
                    <div className="col-12">
                      <h5 className="fw-bold mb-3">Child Information</h5>
                    </div>
                    <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex mb-2"> 
                      <label for="" className="me-2">Full Name:</label>
                      <p>Marthon Robbin</p>
                    </div>
                    <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex mb-2"> 
                      <label for="" className="me-2">Gender:</label>
                      <p>Male</p>
                    </div>                    
                    <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex mb-2"> 
                      <label for="" className="me-2">DOB:</label>
                      <p>mm/dd/yyyy</p>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-12 mt-4">
                      <Link className="btn btn-primary" to={`/students/student-details/student-courses/${studentData.id}`}>View Courses</Link>  
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>
    </TutorLayout>
    </>
  );
};

export default CourseStudentListing;