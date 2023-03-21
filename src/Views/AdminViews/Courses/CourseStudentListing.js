import {React, useState, useEffect} from "react";
import { Dropdown } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faCheck, faEllipsisV, faEye } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from '../../../Layouts/AdminLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import { CourseStudentData } from "./Data/data";
import './index.css'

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
    "Name",
    "Email",
    "Purchased On",
    "Status",
    "Action",
];

  
return (
    <>
    <Layout>
      <section className="course-listing">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Students Listings</h2>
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
                      <td>
                        {value.date}
                      </td>
                      <td>
                        <span className={`status-tag ${value.status=="complete" ? 'green-tag' :
                          value.status=='incomplete' ? 'red-tag':
                          ''} `}>
                            {value.status}
                        </span>
                        </td>
                      <td>
                        <Dropdown align="end">
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                                <FontAwesomeIcon icon={faEllipsisV} />
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item as={Link} to="/courses/course-detail/course-listing/course-content"><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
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

export default CourseStudentListing;