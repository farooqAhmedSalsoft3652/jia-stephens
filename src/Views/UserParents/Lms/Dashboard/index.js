import React from "react"
import { Col, Row } from "react-bootstrap";
import ProgressBar from 'react-bootstrap/ProgressBar';
import { Link } from "react-router-dom";
import { images } from "../../../../Assets/Index";
import { CChart } from '@coreui/react-chartjs'
import Card from 'react-bootstrap/Card';
import { DropDown } from "../../../../Components/TextInputs/InputField";
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar'

import './styles.css';



export const selYearsOpts = [
  {value:"Year", label: "Year"},
  {value:"2022", label: "2022"},
  {value:"2021", label: "2021"},
  {value:"2020", label: "2020"},
  {value:"2019", label: "2019"},
  {value:"2018", label: "2018"},
  {value:"2017", label: "2017"},
  {value:"2016", label: "2016"},
  {value:"2015", label: "2015"},
  {value:"2014", label: "2014"},
  {value:"2013", label: "2013"},
  {value:"2012", label: "2012"},
  {value:"2011", label: "2011"},
  {value:"2010", label: "2010"},
]

const LmsDashboard = (children) => {
  return (
    <>
    <LayoutSidebar>
      <section className="dashboard-page">
        <Row>
          <Col xs={12} xxl={7} className="mb-3 mb-xxl-0">
            <Card className="current-courses d-block border-0 mb-0 align-items-center">
              <Card.Header className="page-title d-block d-sm-flex justify-content-between bg-transparent border-0 p-0">
                <h3 className="">Dashboard</h3>
              </Card.Header>
              <Card.Body className="px-0 pt-3 pb-0">
                <Row>
                  <Col xs={12} lg={4} className="mb-3 mb-lg-0">
                    <Card className="cur-courses-card light-blue border-0 rounded-3">
                      <Card.Header className="d-flex bg-transparent border-0 pt-3">
                        <img src={images.onlineEducation} alt="" />
                        <p className="ms-auto mb-0 text-blue">Enrolled</p>
                      </Card.Header>
                      <Card.Body className="pb-3">
                        <Card.Title className="mb-3">Interaction Design</Card.Title>
                        <p className="text-blue mb-1">Progress</p>
                        <ProgressBar now={50} label="" />
                        <p className="text-blue mb-0 mt-2 text-end">60%</p>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col xs={12} lg={4} className="mb-3 mb-lg-0">
                    <Card className="cur-courses-card see-blue border-0 rounded-3">
                      <Card.Header className="d-flex bg-transparent border-0 pt-3">
                        <img src={images.onlineEducation} alt="" />
                        <p className="ms-auto mb-0 text-blue">Enrolled</p>
                      </Card.Header>
                      <Card.Body className="pb-3">
                        <Card.Title className="mb-3">Interaction Design</Card.Title>
                        <p className="text-blue mb-1">Progress</p>
                        <ProgressBar now={50} label="" />
                        <p className="text-blue mb-0 mt-2 text-end">60%</p>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col xs={12} lg={4} className="mb-3 mb-lg-0">
                    <Card className="cur-courses-card light-orange border-0 rounded-3">
                      <Card.Header className="d-flex bg-transparent border-0 pt-3">
                        <img src={images.onlineEducation} alt="" />
                        <p className="ms-auto mb-0 text-blue">Enrolled</p>
                      </Card.Header>
                      <Card.Body className="pb-3">
                        <Card.Title className="mb-3">Interaction Design</Card.Title>
                        <p className="text-blue mb-1">Progress</p>
                        <ProgressBar now={50} label="" />
                        <p className="text-blue mb-0 mt-2 text-end">60%</p>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </Card.Body>
            </Card>            
          </Col>
          <Col xs={12} xxl={5}>
            <Card className="dash-notic-board d-block border-0 mb-0 align-items-center">
              <Card.Header className="page-title d-block d-sm-flex justify-content-between bg-transparent border-0 p-0">
                <h3 className="mb-3">Notice Board</h3>
                <Link to="/lms/notice-board" className="ms-auto align-self-center text-decoration-underline">View All</Link>
              </Card.Header>
              <Card.Body className="bg-blue text-center">
                <img src={images.noticBoradImg} alt="" />
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col xs={12} xl={7} className="mt-4">
            <div className="card dash-past-course d-block border-0 mb-0 align-items-center">
              <div className="card-header page-title mb-3 d-block d-sm-flex justify-content-between bg-transparent border-0 p-0">
                <h3 className="fw-bold mb-0 align-self-center">Past Courses</h3>
                <DropDown selOpts={selYearsOpts} />
              </div>
              <div className="card-body px-0 py-0">
                <Row>
                  <Col xl={12} className="mb-3">
                    <div className="shadow-sm p-3">
                      <Row className="align-items-center">
                        <Col md={4} className="mb-2 mb-xl-0">
                          <h6 className="mb-1">Interaction Design</h6>
                          <p>End March 2021</p>
                        </Col>
                        <Col md={4} className="text-md-center mb-2 mb-xl-0">
                          <h6 className="mb-1">93/100</h6>
                          <p>Score</p>
                        </Col>
                        <Col md={4} className="d-md-flex justify-content-end text-center">
                          <div className="status-tag bg-green text-white">Complete</div>
                        </Col>
                      </Row>
                    </div>
                  </Col>
                  <Col xl={12} className="mb-3">
                    <div className="shadow-sm p-3">
                      <Row className="align-items-center">
                        <Col md={4} className="mb-2 mb-xl-0">
                          <h6 className="mb-1">Interaction Design</h6>
                          <p>End March 2021</p>
                        </Col>
                        <Col md={4} className="text-md-center mb-2 mb-xl-0">
                          <h6 className="mb-1">93/100</h6>
                          <p>Score</p>
                        </Col>
                        <Col md={4} className="d-md-flex justify-content-end text-center">
                          <div className="status-tag bg-green text-white">Complete</div>
                        </Col>
                      </Row>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          </Col>
          <Col xs={12} xl={5} className="mt-4">
            <Card className="dash-atten-repo d-block border-0 mb-0 align-items-center">
              <Card.Header className="mb-3 page-title d-block d-sm-flex justify-content-between bg-transparent border-0 p-0">
                <h2 className="mt-1">Attendance Reports</h2>
                <Link to="/lms/attendance" className="ms-auto align-self-center text-decoration-underline">View All</Link>
              </Card.Header>
              <Card.Body className="px-3 py-2 bg-white shadow-sm">
                <CChart
                    type="line"
                    height = "85"
                    options={{
                      scales: {
                        y: {
                            suggestedMin: 0,
                            suggestedMax: 40
                        }
                      }
                    }}
                    data={{
                      labels: ["Jan", "Feb", "Mar", "Apr", "May"],
                      tension: "0.5",
                      datasets: [
                        {
                          label: "My First dataset",
                          fill: true,
                          backgroundColor: "rgba(234, 238, 255, 0.56)",
                          borderColor: "#1F1F4F",
                          pointBackgroundColor: "#1F1F4F",
                          pointBorderColor: "#fff",
                          borderWidth: 1,
                          data: [35, 30, 35, 30, 35],
                          tension: 0.5
                        },
                        {
                          label: "My Second dataset",
                          backgroundColor: "rgba(151, 187, 205, 0.2)",
                          borderColor: "#AFDCE7",
                          pointBackgroundColor: "#AFDCE7",
                          borderWidth: 1,
                          pointBorderColor: "#fff",
                          data: [30, 35, 30, 35, 30],
                          tension: 0.5
                        },
                      ],
                    }}
                    />
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Row>
          <Col xs={12} xl={7} className="mt-4">
            <Card className="dash-past-course d-block border-0 mb-0 align-items-center">
              <Card.Header className="mb-3 page-title d-block d-sm-flex justify-content-between bg-transparent border-0 p-0">
                <h2 className="">My Activities</h2>
              </Card.Header>
              <Card.Body className="px-0 py-0 pb-0">
                <Row>
                  <Col xl={12} className="mb-3">
                    <div className="shadow-sm p-3">
                      <Row className="align-items-center">
                        <Col md={5} className="mb-2 mb-md-0">
                          <div class="d-flex">
                            <img class="align-self-center d-none d-lg-block" src={images.TextIcon} alt="" />
                            <div class="author-body align-self-center ms-lg-2">
                              <h6 className="mb-1">Typography Enhancement</h6>
                              <p>End March 2021</p>
                            </div>
                          </div>
                        </Col>
                        <Col md={4} className="mb-2 mb-md-0">
                          <h6 className="mb-1  text-yellow">Thus 21 April 2022</h6>
                          <p>Due Date</p>
                        </Col>
                        <Col md={3} className="d-flex justify-content-end text-center">
                          <div className="status-outline yellow-tag">Submit Task</div>
                        </Col>
                      </Row>
                    </div>
                  </Col>
                  <Col xl={12} className="mb-0">
                    <div className="shadow-sm p-3">
                      <Row className="align-items-center">
                        <Col md={5} className="mb-2 mb-md-0">
                          <div class="d-flex">
                            <img class="align-self-center d-none d-lg-block" src={images.TextIcon} alt="" />
                            <div class="author-body align-self-center ms-lg-2">
                              <h6 className="mb-1">Typography Enhancement</h6>
                              <p>End March 2021</p>
                              
                            </div>
                          </div>
                        </Col>
                        <Col md={4} className="mb-2 mb-md-0">
                          <h6 className="mb-1  text-yellow">Thus 21 April 2022</h6>
                          <p>Due Date</p>
                        </Col>
                        <Col md={3} className="d-flex justify-content-end text-center">
                          <div className="status-outline yellow-tag">Submit Task</div>
                        </Col>
                      </Row>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
              <Card.Footer className="bg-transparent border-top-0">
                <Link to="/lms/activities" className="text-decoration-underline">View All</Link>
              </Card.Footer>
            </Card>
          </Col>
          <Col xs={12} xl={5} className="mt-4">
            <div className="card dash-past-course d-block border-0 mb-0 align-items-center">
              <Card.Header className="mb-3 page-title d-block d-sm-flex justify-content-between bg-transparent border-0 p-0">
                <h2 className="">Incident Reports</h2>
              </Card.Header>
              <Card.Body className="px-3 py-2 bg-white shadow-sm">
                <Row>
                  <Col xl={12} className="">
                    <div className="py-3 px-2 border-bottom">
                      <Row className="align-items-center">
                        <Col md={8} className="mb-2 mb-md-0">
                        <div class="d-flex">
                          <img class="align-self-center" src={images.circleYellowFill} alt="" />
                            <div class="author-body align-self-center ms-3">
                              <p>Jan 21, 2022</p>
                              <h6 className="mb-1">Assignment was not completed</h6>
                            </div>
                          </div>
                        </Col>
                        <Col md={4} className="d-flex justify-content-md-end text-center">
                          <div className="status-tag red-tag">Incompleted</div>
                        </Col>
                      </Row>
                    </div>
                  </Col>
                  <Col xl={12} className="">
                    <div className="py-3 px-2">
                      <Row className="align-items-center">
                        <Col md={8} className="mb-2 mb-md-0">
                        <div class="d-flex">
                          <img class="align-self-center" src={images.circleYellowFill} alt="" />
                            <div class="author-body align-self-center ms-3">
                              <p>Jan 21, 2022</p>
                              <h6 className="mb-1">Assignment was not completed</h6>
                            </div>
                          </div>
                        </Col>
                        <Col md={4} className="d-flex justify-content-md-end text-md-center">
                          <div className="status-tag red-tag">Incompleted</div>
                        </Col>
                      </Row>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
              <Card.Footer className="bg-transparent border-top-0">
                <Link to="/lms/incident-reports" className="text-decoration-underline">View All</Link>
              </Card.Footer>
            </div>
          </Col>
        </Row>
        {/* <div className="card d-block card-chart border-0 mb-0 mt-3 mt-lg-4 align-items-center">
          <div className="card-header d-block d-sm-flex justify-content-between bg-transparent border-0 p-0 ">
          <h6><Link to="/lms/attendance">My Attendance</Link></h6>
          <h6><Link to="/lms/activities">My Activities</Link></h6>
          <h6><Link to="/lms/incident-reports">Incident Reports</Link></h6>
          <h6><Link to="/lms/notice-board">Notice Board</Link></h6>
          </div>
                   
        </div> */}
      </section>
    </LayoutSidebar>
    </>
  )
}

export default LmsDashboard