import React from 'react'
import { useNavigate } from 'react-router-dom';
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { CChart } from '@coreui/react-chartjs';
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar';
import './styles.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';

const LmsCourseProgress = () => {
  const navigate = useNavigate()
  return (
    <>
    <LayoutSidebar>
      
      <section className='progress-page'>
        <Row className="row">
            <Col sm={12}>
              <div className="page-title mb-3">
                  <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Current Progress</h2>
              </div>  
            </Col>
          </Row>
          <Row>
            <Col sm={12}>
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
              </Col>
          </Row>
      </section>
    </LayoutSidebar>

    
    </>
  )
}

export default LmsCourseProgress