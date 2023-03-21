import {React, useState, useEffect} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from '../../../Layouts/AdminLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import { StudentsAttendances } from "./Data/data";
import MainButton from "../../../Components/Buttons/MainButton";
import './index.css'

const StudentsAttendance = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

  const [studentData, setStudentData] = useState({})

  useEffect(() => {
    StudentsAttendances.forEach(item => {
      if (item.id === userId){
        setStudentData(item)
      }
    });
  })

  const tableHeader = [
    "S.No.",
    "Date",
    "Status",
];

  
return (
    <>
    <Layout>
      <section className="students-course-page">
        <div className="page-title">
          <div className="row">

            <div className="col-12 col-sm-12 mb-4 d-md-flex align-md-items-center">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Student Attendance</h2>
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
                StudentsAttendances.map((value, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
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
    </Layout>
    </>
  );
};

export default StudentsAttendance;