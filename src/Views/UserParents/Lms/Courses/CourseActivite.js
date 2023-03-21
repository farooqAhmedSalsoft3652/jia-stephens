import {React, useState, useEffect} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faCheck, faCloudArrowDown, faCloudArrowUp,} from "@fortawesome/free-solid-svg-icons";
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar'
import CustomTables from "../../../../Components/Table/CustomTables";
import { CourseActiviteData } from "./Data/data";
import './styles.css'

const LmsCourseActivite = () => {
  
  const navigate = useNavigate()

  const [studentData, setStudentData] = useState({})

  useEffect(() => {
    CourseActiviteData.forEach(item => { 
        setStudentData(item)
    });
  })

  const tableHeader = [
    "S.No.",
    "Activity Title",
    "Guide File",
    "Submission Date",
    "Submission Status",
    "Deadline Status",
    "Action",
];

  
return (
    <>
    <LayoutSidebar>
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
                      <td>{value.submissionDate}</td>
                      <td>
                        <span className={`status-tag ${value.submissionStatus=="submitted" ? 'green-tag' :
                          value.submissionStatus=='pending' ? 'yellow-tag':
                          ''} `}>
                            {value.submissionStatus}
                        </span>
                      </td>
                      <td>
                        <span className={`status-tag ${value.deadlineStatus=="exceeded" ? 'yellow-tag' : 'red-tag'
                          }`}>
                            {value.deadlineStatus}
                        </span>
                      </td>
                      <td>
                      {
                          value.action ? (
                            <>
                              <Link><FontAwesomeIcon icon={faCloudArrowDown} className="me-2" /> Download</Link>
                            </>
                          ) :
                          <>
                            <Link><FontAwesomeIcon icon={faCloudArrowUp} className="me-2" /> Resubmit</Link>
                          </>
                        }
                      </td>
                    </tr>
                  );
                })
               }
            </CustomTables>
      </section>
      </LayoutSidebar>
    </>
  );
};

export default LmsCourseActivite;