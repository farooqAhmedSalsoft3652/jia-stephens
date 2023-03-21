import {React, useState, useEffect} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from '../../../Layouts/AdminLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import { studentsData } from "./Data/data";
import './index.css'

const StudentsCourses = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

  const [studentData, setStudentData] = useState({})

  useEffect(() => {
    studentsData.forEach(item => {
      if (item.id === userId){
        setStudentData(item)
      }
    });
  })

  const tableHeader = [
    "S.No.",
    "Course Title",
    "Tutor Name",
    "Purchased On",
    "Status",
    "Action",
];

  
return (
    <>
    <Layout>
      <section className="students-course-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Student Courses</h2>
            </div>
          </div>
        </div>
        <CustomTables
          tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
          >   
              {studentData.courses ? (
                studentData?.courses?.map((value, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{value.courseTitle}</td>
                      <td>{value.tutorName}</td>
                      <td>{value.purchasedOn}</td>
                      <td>
                        <span className={`status-tag ${value.status=="completed" ? 'green-tag' :
                          value.status=='inprogress' ? 'yellow-tag':
                          ''} `}>
                          {value.status}
                        </span>
                      </td>
                      <td>
                      {value.action}
                        <Link to={`/students/student-details/student-course-details/${studentData.id}`}>View</Link>
                      </td>
                    </tr>
                  );
                })
                ): "" }
            </CustomTables>
      </section>
      </Layout>
    </>
  );
};

export default StudentsCourses;