import {React, useState, useEffect} from "react";
import { Dropdown } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faCheck, faEllipsisV, faEye } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import TutorLayout from '../../../Layouts/TutorLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import { CourseStudentData } from "./Data/data";


const CourseStudentListing = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

  const [studentData, setStudentData] = useState({})

  useEffect(() => {
    CourseStudentData.forEach(item => {
      if (item.id === userId){
        setStudentData(item)
      }
    });
  })

  const tableHeader = [
    "S.No.",
    "Student Name",
    "Email",
    "Purchased On",
    "Action",
];

  
return (
    <>
    <TutorLayout>
      <section className="course-listing">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Enrolled Students Listings</h2>
            </div>
          </div>
        </div>
        <CustomTables
          tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
          > 
              {
                CourseStudentData.map((value, index) => {
                  return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{value.name}</td>
                      <td>{value.email}</td>
                      <td>{value.date}</td>
                      <td>
                        <Link to="/courses/course-detail/course-listing/vide-details">View</Link>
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

export default CourseStudentListing;