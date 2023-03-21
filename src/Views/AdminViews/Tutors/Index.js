import {React, useState, useEffect} from "react";
import { Link } from "react-router-dom";
import { faEllipsisV, faEye, faCheck,faBan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dropdown } from "react-bootstrap";
import Layout from '../../../Layouts/AdminLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import { tutorData } from "./Data/data";
import {CustomModal} from "../../../Components/Modal";
import './index.css'


const Tutors = (props) => { 

    // Modal Initialized
  const [activeTutor, setActiveTutor] = useState(false);
  const [activeTutorConfirm, setActiveTutorConfirm] = useState(false);

  const [inActiveTutor, setInActiveTutor] = useState(false);
  const [inActiveTutorConfirm, setInActiveTutorConfirm] = useState(false);

    // Modal Show Active Tutor
    const showActiveTutor = (e) => {
      e.preventDefault()
      setActiveTutor(true)
    }
    const onConfirmActive =() =>{
        setActiveTutor(false)
        setActiveTutorConfirm(true)
    }

    // Modal InActive Tutor
    const showInActiveTutor = (e) => {
    e.preventDefault()
    setInActiveTutor(true)
    }
    const onConfirmInactive =() =>{
        setInActiveTutor(false)
        setInActiveTutorConfirm(true)
    }



    // Modal Close Action
    const hideModal = () => {
        setInActiveTutor(false)
        setInActiveTutorConfirm(false)
        setActiveTutor(false)
        setActiveTutorConfirm(false)
        
    }

        // Data Table 
    const [tableData, setData] = useState([]);
  
    useEffect(() => {
      setData(tutorData);
    }, []);
    
    const tableHeader = [
      "ID",
      "Name",
      "Email",
      "Added On",
      "Status",
      "Action",
  ];

  return (
    <>
    <Layout>
        <section className="tutor-page">
            <div className="page-title mb-0">
                <div className="row">
                    <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center">
                        <h2 className="">Tutors</h2>
                        <Link to="/tutors/add-tutor" className="btn btn-primary ms-auto mt-2 mt-lg-0">Add Tutor</Link>
                    </div>
                </div>
            </div>

            <CustomTables
            tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
            >
                {tableData.map((item) => (
                <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.registered}</td>
                    <td>
                    <span className={`status-tag ${item.status ? 'green-tag' : 'red-tag'}`}>
                        {item.status ? 'Active' :  'Inactive'}
                    </span>
                    </td>
                    <td>
                    {/* {item.action} */}
                    <Dropdown>
                        <Dropdown.Toggle variant="" id="dropdown-basic">
                            <FontAwesomeIcon icon={faEllipsisV} />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            <Dropdown.Item as={Link} to={`/tutors/tutor-details/${item.id}`}><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                            {item.status ?
                            <Dropdown.Item onClick={showInActiveTutor}><FontAwesomeIcon icon={faBan} />Mark as Inactive</Dropdown.Item> :           
                            <Dropdown.Item onClick={showActiveTutor}><FontAwesomeIcon icon={faCheck} />Mark as Active</Dropdown.Item>
                            }
                        </Dropdown.Menu>
                    </Dropdown>
                    </td>
                </tr>
                ))}
            </CustomTables>     
        </section>
    </Layout>

        {/* Tutor Active Modal  */}    
    <CustomModal
        show={activeTutor}
        onHide={hideModal}  
        onConfirm={onConfirmActive}        

        title="Active"
        text='Are you sure you mark tutor as active?'
    />
    <CustomModal
        show={activeTutorConfirm}
        onHide={hideModal}  
        onSuccessAction={hideModal}

        title="Active"
        text='Tutor has been marked as active'
        success
    />


    {/* Tutor InActive Modal  */}
    <CustomModal
        show={inActiveTutor}
        onHide={hideModal}
        onConfirm={onConfirmInactive}

        title="Inactive"
        text='Are you sure you mark tutor as Inactive?'
    />
    <CustomModal
        show={inActiveTutorConfirm}
        onHide={hideModal}  
        onSuccessAction={hideModal}

        title="Inactive"
        text='Tutor has been marked as inactive'
        success
    />

    </>
  );
};

export default Tutors;
