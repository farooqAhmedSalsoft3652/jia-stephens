import {React, useState, useEffect} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar'
import CustomTables from "../../../../Components/Table/CustomTables";
import { dashAttenData } from "./Data/data";
import MainButton from "../../../../Components/Buttons/MainButton";
import './styles.css'

const LmsAttendance = () => {
  
  const navigate = useNavigate()

  const [attendance, setStudentData] = useState([])

  useEffect(() => {
    setStudentData(dashAttenData)
  })

  const tableHeader = [
    "S.No.",
    "Course Title",
    "Child Name",
    "Tutor Name",
    "Date",
    "Status",
];

  
return (
    <>
    <LayoutSidebar>
      <section className="course-page">
        <div className="page-title">
          <div className="row">

            <div className="col-12 col-sm-12 mb-4 d-md-flex align-md-items-center">
              <h2 className="mb-0"><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />My Attendance</h2>
              <MainButton
              btnText="Export CSV"
              btnClass="btn-primary ms-auto" />
            </div>
          </div>
        </div>
        <CustomTables
          tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
          >    
              {
                attendance.map((value, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{value.courseTitle}</td>
                      <td>{value.childName}</td>
                      <td>{value.tutorName}</td>
                      <td>{value.date}</td>
                      <td>
                        <span className={`status-tag ${value.status=="present" ? 'green-tag' :
                          value.status=='absent' ? 'red-tag':
                          ''} `}>
                            {value.status}
                        </span>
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

export default LmsAttendance;