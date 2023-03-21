import {React, useState, useEffect} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from '../../../Layouts/AdminLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import { studentsActivities } from "./Data/data";
import './index.css'

const StudentsActivite = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

  const [studentData, setStudentData] = useState({})

  useEffect(() => {
    studentsActivities.forEach(item => {
      if (item.id === userId){
        setStudentData(item)
      }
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
    <Layout>
      <section className="students-course-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Student Activities</h2>
            </div>
          </div>
        </div>
        <CustomTables
          tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
          >  
              {
                studentsActivities.map((value, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{value.activityTitle}</td>
                      <td>{value.guideFile}</td>
                      <td>
                        {value.submissionDate}
                      </td>
                      <td>
                        <span className={`status-tag ${value.submissionStatus=="submitted" ? 'green-tag' :
                          value.submissionStatus=='pending' ? 'yellow-tag':
                          ''} `}>
                            {value.submissionStatus}
                        </span>
                      </td>
                      <td>
                        <span className={`status-tag ${value.deadlineStatus=="exceeded" ? 'yellow-tag' :
                          value.deadlineStatus=='Not Exceeded' ? 'red-tag':
                          ''} `}>
                            {value.deadlineStatus}
                        </span>
                        </td>
                      <td>
                        <Link to="#/">Download</Link>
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

export default StudentsActivite;