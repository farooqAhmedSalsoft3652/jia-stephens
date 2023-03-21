import {React, useState, useEffect} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate, useParams } from "react-router-dom";
import Layout from '../../../Layouts/AdminLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import { CourseActiviteData } from "./Data/data";
import { Dropdown } from "react-bootstrap";
import './index.css'

const CourseActiviteDetails = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

  const [studentData, setStudentData] = useState({})

  useEffect(() => {
    CourseActiviteData.forEach(item => {
      if (item.id === userId){
        setStudentData(item)
        // console.log("Sttaus",studentData)
      }
    });
  })
  
 

  const tableHeader = [
    "S.No.",
    "Child Name",
    "Submission Date",
    "Submission Status",
    "Action",
];


  
return (
    <>
    <Layout>
      <section className="course-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4 d-flex">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Activity Detail</h2>
              <div className="status ms-auto">
                <span className={`d-inline-block w-auto h-auto p-1 px-2 status-tag ${studentData.deadlineStatus=='exceeded' ? 'red-tag' :
                studentData.deadlineStatus=='notexceeded' ? 'red-tag':''}`}>
                
                Deadline Status: {studentData.deadlineStatus=="exceeded" ? 'Exceeded' :
                studentData.deadlineStatus=='notexceeded' ? ' Not Exceeded': ''} </span>
              </div>
            </div>
            <div className="col-12">
              <h6 className="fw-medium">Activity Title: {studentData.activityTitle}</h6>
              <p>Submission Deadline: {studentData.submissionDeadLine}</p>
              <p>Total Submissions: {studentData.submissionTotal}</p>
              <p>Guide File: {studentData.guideFile}</p>
            </div>
          </div>
        </div>
        
        <CustomTables
            tableTitles={tableHeader}
            >     
              {
                CourseActiviteData.map((value, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{value.childName}</td>
                      <td>{value.submissionDate}</td>
                      
                      <td>
                        <span className={`status-tag ${value.submissionStatus=="submitted" ? 'green-tag' :
                          value.submissionStatus=='pending' ? 'yellow-tag':
                          ''} `}>
                            {value.submissionStatus}
                        </span>
                        </td>
                      <td>
                        action
                      </td>
                    </tr>
                  );
                })
               }
            </CustomTables>
      </section>
    </Layout>
    </>
  );
};

export default CourseActiviteDetails;