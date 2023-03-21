import {React, useState, useEffect} from "react";
import { faEllipsisV, faEye, faCheck,faBan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dropdown } from "react-bootstrap";
import CustomTables from "../../../Components/Table/CustomTables";

import { studentsData } from "./Data/data";

import './index.css'
import { Link } from "react-router-dom";
import {CustomModal} from "../../../Components/Modal";
import Layout from '../../../Layouts/AdminLayout/Layout'

const Students = (props) => {
  
  const [tableData, setData] = useState([]);
  // Modal Initialized
const [activeStudent, setActiveStudent] = useState(false);
const [activeStudentConfirm, setActiveStudentConfirm] = useState(false);

const [inActiveStudent, setInActiveStudent] = useState(false);
const [inActiveStudentConfirm, setInActiveStudentConfirm] = useState(false);
  
  useEffect(() => {
    setData(studentsData);
  }, []);
  
  const tableHeader = [
    "ID",
    "Parent Name",
    "Email",
    "Registered On",
    "Phone #",
    "Status",
    "Action",
];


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


return (
    <>
      <Layout>
        <section className="students-page">
          <div className="page-title">
            <div className="row">
              <div className="col-12 col-sm-12 mb-4">
                <h2 className="">Students</h2>
              </div>
            </div>
          </div>
          <CustomTables
            tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
            >
            {tableData.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.parentName}</td>
                <td>{item.email}</td>
                <td>{item.registered}</td>
                <td>{item.phone}</td>
                <td>
                  <span className={`status-tag ${item.status ? 'green-tag' : 'red-tag'}`}>
                    {item.status ? 'Active' :  'Inactive'}
                  </span>
                </td>
                <td>
                  {item.action}
                  <Dropdown>
                    <Dropdown.Toggle variant="" id="dropdown-basic">
                        <FontAwesomeIcon icon={faEllipsisV} />
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                        <Dropdown.Item as={Link} to={`/students/student-details/${item.id}`}><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                        {item.status ?
                          <Dropdown.Item as={Link} onClick={showInActiveStudent}><FontAwesomeIcon icon={faBan} />Mark as Inactive</Dropdown.Item> :           
                          <Dropdown.Item as={Link} onClick={showActiveStudent}><FontAwesomeIcon icon={faCheck} />Mark as Active</Dropdown.Item>
                        }
                    </Dropdown.Menu>
                  </Dropdown>
                </td>
              </tr>
            ))}
          </CustomTables>
        </section>
      </Layout>
      {/* Student Active Modal  */}    
      <CustomModal
          show={activeStudent}
          onHide={hideModal}  
          onConfirm={onConfirmActive}        

          title="Active"
          text='Are you sure you mark Student as active?'
      />
      <CustomModal
          show={activeStudentConfirm}
          onHide={hideModal}  
          onSuccessAction={hideModal}

          title="Active"
          text='Student has been marked as active'
          success
      />


      {/* Stdent InActive Modal  */}
      <CustomModal
          show={inActiveStudent}
          onHide={hideModal}
          onConfirm={onConfirmInactive}

          title="Inactive"
          text='Are you sure you mark Student as Inactive?'
      />
      <CustomModal
          show={inActiveStudentConfirm}
          onHide={hideModal}  
          onSuccessAction={hideModal}

          title="Inactive"
          text='Student has been marked as inactive'
          success
      />
    </>
  );
};

export default Students;