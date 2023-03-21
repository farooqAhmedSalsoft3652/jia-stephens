import {React, useState, useEffect} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faCheck, faEllipsisV, faEye } from "@fortawesome/free-solid-svg-icons";
import TutorLayout from '../../../Layouts/TutorLayout/Layout';
import CustomTables from "../../../Components/Table/CustomTables";
import { CourseActiviteData } from "./Data/data";
import { Dropdown } from "react-bootstrap";


const CourseActivite = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

  const [studentData, setStudentData] = useState({})

  useEffect(() => {
    CourseActiviteData.forEach(item => {
      if (item.id === userId){
        setStudentData(item)
      }
    });
  })

  const tableHeader = [
    "S.No.",
    "Activity Title",
    "Guide File",
    "Submission Deadline",
    "Total Submission",
    "Deadline Status",
    "Action",
];

  
return (
    <>
    <TutorLayout>
      <section className="course-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Activities</h2>
            </div>
          </div>
        </div>
        <CustomTables
          tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
          >    
                {console.log(studentData)}
              {
                
                CourseActiviteData.map((value, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{value.activityTitle}</td>
                      <td>{value.guideFile}</td>
                      <td>{value.submissionDeadLine}</td>
                      <td>{value.submissionTotal}</td>
                      <td>
                        <span className={`status-tag ${value.deadlineStatus ? 'red-tag' : 'yellow-tag'} `}>
                            {value.deadlineStatus ? 'Exceed' : 'Not Exceed' }
                        </span>
                        </td>
                      <td>
                        <Dropdown align="end">
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                                <FontAwesomeIcon icon={faEllipsisV} />
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item as={Link} to={`/courses/course-detail/course-activities/details/${value.id}`}><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                                <Dropdown.Item as={Link}><FontAwesomeIcon icon={faCheck} />Edit</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                      </td>
                    </tr>
                  );
                })
               }
            </CustomTables>
      </section>
      </TutorLayout>
    </>
  );
};

export default CourseActivite;