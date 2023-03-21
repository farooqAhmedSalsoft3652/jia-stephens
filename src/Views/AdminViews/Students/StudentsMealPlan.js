import {React, useState, useEffect} from "react";
import { Dropdown } from "react-bootstrap";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faBan, faCheck, faEllipsisV, faEye } from "@fortawesome/free-solid-svg-icons";
import Layout from '../../../Layouts/AdminLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import { StudentsMealPlans } from "./Data/data";
import {CustomModal} from "../../../Components/Modal";

import './index.css'
const StudentsMealPlan = () => {
  
  const navigate = useNavigate()
  const {userId} = useParams()

    // Modal Initialized
const [activeStudent, setActiveStudent] = useState(false);
const [activeStudentConfirm, setActiveStudentConfirm] = useState(false);

const [inActiveStudent, setInActiveStudent] = useState(false);
const [inActiveStudentConfirm, setInActiveStudentConfirm] = useState(false);

  // Modal Show Active Student
  const showActiveStudent = (e) => {
    e.preventDefault()
    setActiveStudent(true)
  }
  const onConfirmActive =() =>{
      setActiveStudent(false)
      setActiveStudentConfirm(true)
  }

  // Modal InActive Student
  const showInActiveStudent = (e) => {
  e.preventDefault()
  setInActiveStudent(true)
  }
  const onConfirmInactive =() =>{
      setInActiveStudent(false)
      setInActiveStudentConfirm(true)
  }



  // Modal Close Action
  const hideModal = () => {
      setInActiveStudent(false)
      setInActiveStudentConfirm(false)
      setActiveStudent(false)
      setActiveStudentConfirm(false)
  }

  const tableHeader = [
    "ID",
    "Meal Name",
    "Meal Date",
    "Meal Type",
    "Meal Time",
    "Added On",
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
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Meal Plans</h2>
            </div>
          </div>
        </div>
        <CustomTables
          tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
          >  
              {
                StudentsMealPlans.map((value, index) => {
                  return (
                    <tr key={index}>
                      <td>{value.id}</td>
                      <td>{value.mealName}</td>
                      <td>{value.mealDate}</td>
                      <td>{value.mealType}</td>
                      <td>{value.mealTime}</td>
                      <td>{value.addedOn}</td>
                      <td>
                        <span className={`status-tag ${value.status ? 'green-tag' : 'red-tag'}`}>
                          {value.status ? 'Active' :  'Inactive'}
                        </span>
                      </td>
                      <td>
                      <Dropdown>
                        <Dropdown.Toggle variant="" id="dropdown-basic">
                            <FontAwesomeIcon icon={faEllipsisV} />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            <Dropdown.Item as={Link} to={`/students/students-meal/${value.id}/students-meal-details/`}><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                            {value.status ?
                              <Dropdown.Item as={Link} onClick={showInActiveStudent}><FontAwesomeIcon icon={faBan} />Mark as Inactive</Dropdown.Item> :           
                              <Dropdown.Item as={Link} onClick={showActiveStudent}><FontAwesomeIcon icon={faCheck} />Mark as Active</Dropdown.Item>
                            }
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
      {/* Student Active Modal  */}    
    <CustomModal
        show={activeStudent}
        onHide={hideModal}  
        onConfirm={onConfirmActive}        

        title="Active"
        text='Are you sure you mark Plan as active?'
    />
    <CustomModal
        show={activeStudentConfirm}
        onHide={hideModal}  
        onSuccessAction={hideModal}

        title="Active"
        text='Plan has been marked as active'
        success
    />


    {/* Stdent InActive Modal  */}
    <CustomModal
        show={inActiveStudent}
        onHide={hideModal}
        onConfirm={onConfirmInactive}

        title="Inactive"
        text='Are you sure you mark Plan as Inactive?'
    />
    <CustomModal
        show={inActiveStudentConfirm}
        onHide={hideModal}  
        onSuccessAction={hideModal}

        title="Inactive"
        text='Plan has been marked as active'
        success
    />

    </>
  );
};

export default StudentsMealPlan;