import {React, useState, useEffect} from "react";
import { Link } from "react-router-dom";
import { faEllipsisV, faEye, faCheck,faBan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dropdown } from "react-bootstrap";
import Layout from '../../../Layouts/AdminLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import { coursesData } from "./Data/data";
import {CustomModal} from "../../../Components/Modal";
import './index.css'

const Courses = (props) => { 

    const [tableData, setData] = useState([]);

      // Modal Initialized
    const [activeCourses, setActiveCourses] = useState(false);
    const [activeCoursesConfirm, setActiveCoursesConfirm] = useState(false);

    const [inActiveCourses, setInActiveCourses] = useState(false);
    const [inActiveCoursesConfirm, setInActiveCoursesConfirm] = useState(false);


    
  // Modal Show Active Courses
  const showActiveCourses = (e) => {
    e.preventDefault()
    setActiveCourses(true)
  }
  const onConfirmActive =() =>{
      setActiveCourses(false)
      setActiveCoursesConfirm(true)
  }

  // Modal InActive Courses
  const showInActiveCourses = (e) => {
  e.preventDefault()
  setInActiveCourses(true)
  }
  const onConfirmInactive =() =>{
      setInActiveCourses(false)
      setInActiveCoursesConfirm(true)
  }

  // Modal Close Action
  const hideModal = () => {
      setInActiveCourses(false)
      setInActiveCoursesConfirm(false)
      setActiveCourses(false)
      setActiveCoursesConfirm(false)
  }
  

    useEffect(() => {
      setData(coursesData);
    }, []);
    
    const tableHeader = [
      "ID",
      "Course Title",
      "Tutor Name",
      "Added On",
      "Status",
      "Action",
  ];

  return (
    <>
    <Layout>
        <section className="course-page">
            <div className="page-title mb-0">
                <div className="row">
                    <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center">
                        <h2 className="">Courses</h2>
                        <Link to="/courses/add-course" className="btn btn-primary ms-auto">Add New Course</Link>
                    </div>
                </div>
            </div>
            <CustomTables
                tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
                >
                {tableData.map((item) => (
                <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.courseTitle}</td>
                    <td>{item.email}</td>
                    <td>{item.registered}</td>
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
                            <Dropdown.Item as={Link} to="/courses/course-detail"><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                            {item.status ?
                            <Dropdown.Item as={Link} onClick={showInActiveCourses}><FontAwesomeIcon icon={faBan} />Mark as Inactive</Dropdown.Item> :           
                            <Dropdown.Item as={Link} onClick={showActiveCourses}><FontAwesomeIcon icon={faCheck} />Mark as Active</Dropdown.Item>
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
            show={activeCourses}
            onHide={hideModal}  
            onConfirm={onConfirmActive}        

            title="Active"
            text='Are you sure you mark Courses as active?'
        />
        <CustomModal
            show={activeCoursesConfirm}
            onHide={hideModal}  
            onSuccessAction={hideModal}

            title="Active"
            text='Courses has been marked as active'
            success
        />


        {/* Stdent InActive Modal  */}
        <CustomModal
            show={inActiveCourses}
            onHide={hideModal}
            onConfirm={onConfirmInactive}

            title="Inactive"
            text='Are you sure you mark Courses as Inactive?'
        />
        <CustomModal
            show={inActiveCoursesConfirm}
            onHide={hideModal}  
            onSuccessAction={hideModal}

            title="Inactive"
            text='Courses has been marked as inactive'
            success
        />
        
    </>
  );
};

export default Courses;
