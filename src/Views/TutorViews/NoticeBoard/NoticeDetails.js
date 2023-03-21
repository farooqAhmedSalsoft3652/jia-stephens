import {React, useState, useEffect} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { noticesData } from "./Data/data";
import {Link, useNavigate, useParams } from "react-router-dom";
import TutorLayout from '../../../Layouts/TutorLayout/Layout';


import './styles.css'

const NoticeDetails = () => {
  
  const navigate = useNavigate()
  
  const {userId} = useParams()

  const [noticeData, setNoticesData] = useState({})

  useEffect(() => {
    noticesData.forEach(item => {
      if (item.id === userId){
        setNoticesData(item)
      }
    });
  })

  // console.log("Students Data", noticeData);
  
return (
    <>
    <TutorLayout>
      <section className="notice-detail-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Event Details</h2>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="detail-block media d-block mt-0">
            <div className="media-body flex-grow-1 ps-0">
              <div className="row">
                <div className="col-lg-10 col-xxl-12">
                  <div className="row">
                    <div className="col-12"> 
                      <h3 className="fw-bold mb-3">{noticeData.title}</h3>
                    </div>
                    <div className="col-12 lablename  d-flex"> 
                      <label for="" className="me-2">Published On:</label>
                      <p>{noticeData.publishedOn}</p>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-12 col-xl-10 col-xxl-10 lablename mb-2"> 
                      <p>{noticeData.text}</p>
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

export default NoticeDetails;