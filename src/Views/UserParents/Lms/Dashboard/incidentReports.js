import {React, useState, useEffect} from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faCheck, faEllipsisV, faEye } from "@fortawesome/free-solid-svg-icons";
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar'
import CustomTables from "../../../../Components/Table/CustomTables";
import { dashIncidentRepo } from "./Data/data";
import './styles.css'

const LmsIncidentRepo = () => {
  
  const navigate = useNavigate()

  const [incidentReport, setIncidentReport] = useState([])

  useEffect(() => {
    setIncidentReport(dashIncidentRepo)
  })

  const tableHeader = [
    "S.No.",
    "Course Title",
    "Tutor",
    "Child Name",
    "Date",
    "Action",
];

  
return (
    <>
    <LayoutSidebar>
      <section className="course-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Incident Reports</h2>
            </div>
          </div>
        </div>
        <CustomTables
          tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
          >    
              {
                incidentReport.map((value, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{value.courseTitle}</td>
                      <td>{value.tutorName}</td>
                      <td>{value.childName}</td>
                      <td>{value.date}</td>
                      <td>
                        <Link to={`/lms/incident-reports/report-details/${value.id}`} className="text-decoration-underline">View</Link>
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

export default LmsIncidentRepo;