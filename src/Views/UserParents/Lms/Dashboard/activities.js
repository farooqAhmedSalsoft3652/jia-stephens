import {React, useState, useEffect} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faCheck, faDownload, faEllipsisV, faEye } from "@fortawesome/free-solid-svg-icons";
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar'
import CustomTables from "../../../../Components/Table/CustomTables";
import { dashActiviteData } from "./Data/data";

import './styles.css'

const LmsActivities = () => {
  
  const navigate = useNavigate()
  const [activity, setStudentData] = useState([])

  useEffect(() => {
    setStudentData(dashActiviteData)
  })

  const tableHeader = [
    "S.No.",
    "Course",
    "Child Name",
    "Tutor",
    "Activity Title",
    "Guide File",
    "Submission Deadline",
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
              <h2 className="mb-0"><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />My Activities</h2>
            </div>
          </div>
        </div>
        <CustomTables
          tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
        >    
          {
            activity.map((value, index) => {
              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{value.course}</td>
                  <td>{value.childName}</td>
                  <td>{value.tutor}</td>
                  <td>{value.activityTitle}</td>
                  <td>{value.guideFile}</td>
                  <td>{value.submissionDeadline}</td>
                  <td>{value.submissionStatus}</td>
                  <td>
                    <span className={`status-tag ${value.deadlineStatus=="exceeded" ? 'yellow-tag' :
                      value.deadlineStatus=='notexceeded' ? 'red-tag':
                      ''} `}>
                        {value.deadlineStatus}
                    </span>  
                  </td>
                  <td>
                  {
                    value.action=="resubmit" ? (
                      <>
                        <Link><FontAwesomeIcon icon={faDownload} /> Download</Link>
                        <Link className="ms-2">Resubmit</Link>
                      </>
                    ) :
                    <>
                      <Link><FontAwesomeIcon icon={faDownload} /> Download</Link>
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

export default LmsActivities;