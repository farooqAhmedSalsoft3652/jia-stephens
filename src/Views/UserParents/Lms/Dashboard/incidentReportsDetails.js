import {React, useEffect, useState} from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft  } from "@fortawesome/free-solid-svg-icons";
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar'
// import { images } from "../../../../../Assets/Index";
import { dashIncidentRepo } from "./Data/data";
import './styles.css'
import { Col, Row } from "react-bootstrap";

const LmsIncidentRepoDetails = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

  const [incidentReport, setIncidentReport] = useState([])

  useEffect(() => {
    dashIncidentRepo.forEach(item => {
      if (item.id === userId){
        setIncidentReport(item)
      }
    });
  })

  
return (
    <>
    <LayoutSidebar>
    <section className="students-details-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Report Details</h2>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="detail-block media d-block mt-3">
            <div className="media-left flex-shrink-0 mb-3 mb-lg-0">
              <div className="profile-img m-md-0">
              {/* <img src={}alt="avatar" className="img-fluid ml-0" /> */}
              </div>
            </div>
            <div className="media-body flex-grow-1 ps-0 mt-3">
              <div className="row">
                <div className="col-lg-11 col-xl-11 col-xxl-10">
                  <Row>
                    <Col sm={12} md={4} xl={3} xxl={2} className="lablename mb-2">
                      <h6 className="mb-1">Reported On:</h6>
                    </Col>
                    <Col sm={12} md={8} xl={9} xxl={10} className="lablename mb-2">
                      <p>{incidentReport.reportedOn}</p>
                    </Col>
                  </Row>
                  <Row>
                    <Col sm={12} md={4} xl={3} xxl={2} className="lablename mb-2">
                      <h6 className="mb-1">Course Title:</h6>
                    </Col>
                    <Col sm={12} md={8} xl={9} xxl={10} className="lablename mb-2">
                      <p>{incidentReport.courseTitle}</p>
                    </Col>
                  </Row>
                  <Row>
                    <Col sm={12} md={4} xl={3} xxl={2} className="lablename mb-2">
                      <h6 className="mb-1">Tutor:</h6>
                    </Col>
                    <Col sm={12} md={8} xl={9} xxl={10} className="lablename mb-2">
                      <p>{incidentReport.tutorName}</p>
                    </Col>
                  </Row>
                  <Row>
                    <Col sm={12} md={4} xl={3} xxl={2} className="lablename mb-2">
                      <h6 className="mb-1">Child Name:</h6>
                    </Col>
                    <Col sm={12} md={8} xl={9} xxl={10} className="lablename mb-2">
                      <p>{incidentReport.childName}</p>
                    </Col>
                  </Row>
                  <Row>
                    <Col sm={12} md={4} xl={3} xxl={2} className="lablename mb-2">
                      <h6 className="mb-1">Report Details:</h6>
                    </Col>
                    <Col sm={12} md={6} xl={6} xxl={5} className="lablename mb-2">
                      <p>{incidentReport.reportDetails}</p>
                    </Col>
                  </Row>
                  <Row>
                    <Col sm={12} md={4} xl={3} xxl={2} className="lablename mb-2">
                      <h6 className="mb-1">Uploaded Media:</h6>
                    </Col>
                    <Col sm={12} md={8} xl={9} xxl={10} className="lablename mb-2">                     

                      {incidentReport.uploadedMedia && (
                        <div className="upload-thumb d-flex">
                        {incidentReport?.uploadedMedia?.map((item, index)=>{
                          return(
                            <>
                              <img src={item.upload} alt="" className="me-3" />
                            </>
                          )
                        }) }
                        </div>
                      )}

                    </Col>
                  </Row>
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

export default LmsIncidentRepoDetails;