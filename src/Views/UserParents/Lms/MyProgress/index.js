import React from 'react'
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { CChart } from '@coreui/react-chartjs';
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar';
import './styles.css'

const LmsMyProgress = () => {
  return (
    <>
    <LayoutSidebar>
      
      <section className='progress-page'>
        <Row className="row">
            <Col sm={12}>
              <div className="page-title mb-3">
                  <h2 className="">My Progress</h2>
              </div>  
            </Col>
          </Row>

          <Tabs
          defaultActiveKey="profile"
          id="uncontrolled-tab-example"
          className="mb-3 mt-3"
        >
          <Tab eventKey="home" title="Course A">
          <CChart
                    type="line"
                    height = "90"
                    options={{
                      scales: {
                        y: {
                            suggestedMin: 0,
                            suggestedMax: 40
                        }
                      }
                    }}
                    data={{
                      labels: ["2010", "2011", "2012", "2013", "2014"],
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
          </Tab>
          <Tab eventKey="profile" title="Course B">
          <CChart
                    type="line"
                    height = "90"
                    options={{
                      scales: {
                        y: {
                            suggestedMin: 0,
                            suggestedMax: 40
                        }
                      }
                    }}
                    data={{
                      labels: ["2010", "2011", "2012", "2013", "2014"],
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
          </Tab>
          <Tab eventKey="contact" title="Course C">
          <CChart
                    type="line"
                    height = "90"
                    options={{
                      scales: {
                        y: {
                            suggestedMin: 0,
                            suggestedMax: 40
                        }
                      }
                    }}
                    data={{
                      labels: ["2010", "2011", "2012", "2013", "2014"],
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
          </Tab>
        </Tabs>

    
      </section>
    </LayoutSidebar>

    
    </>
  )
}

export default LmsMyProgress