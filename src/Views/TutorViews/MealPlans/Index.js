import {React, useState, useEffect} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faBan, faCheck, faEllipsisV, faEye, faPenAlt, faPencil } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import CustomTables from "../../../Components/Table/CustomTables";
import TutorLayout from '../../../Layouts/TutorLayout/Layout';
import { Dropdown } from "react-bootstrap";
import {CustomModal} from "../../../Components/Modal";
import { StudentsMealPlans } from "./Data/index";


const MealPlan = () => {

    const [mealTableData, setCourseTableData] = useState([]);

    useEffect(() => {
        setCourseTableData(StudentsMealPlans);
    }, []);
  
  const navigate = useNavigate()
  const {userId} = useParams()

    // Modal Initialized
const [activeMeal, setActiveMeal] = useState(false);
const [activeMealConfirm, setActiveMealConfirm] = useState(false);

const [inActiveMeal, setInActiveMeal] = useState(false);
const [inActiveMealConfirm, setInActiveMealConfirm] = useState(false);

  // Modal Show Active Student
  const showActiveMeal = (e) => {
    e.preventDefault()
    setActiveMeal(true)
  }
//   const onConfirmActive =() =>{
//       setActiveMeal(false)
//       setActiveMealConfirm(true)
//   }

  // Modal InActive Student
  const showInActiveMeal = (e) => {
  e.preventDefault()
  setInActiveMeal(true)
  }

//   const onConfirmInactive =() =>{
//       setInActiveMeal(false)
//       setInActiveMealConfirm(true)
//   }



  // Modal Close Action
  const hideModal = () => {
      setInActiveMeal(false)
      setInActiveMealConfirm(false)
      setActiveMeal(false)
      setActiveMealConfirm(false)
  }

  const tableHeader = [
    "ID",
    "Meal Type",
    "Meal Time",
    "Added On",
    "Status",
    "Action",
];

  
return (
    <>
    <TutorLayout>
      <section className="course-page">
        <div className="page-title">
          <Row>
              <Col xs={12} className="mb-3 d-md-flex align-md-items-center">
                  <h2 className="">Meal Plans</h2>
                  <Link to="/meal-plans/add-meal-plan" className="btn btn-primary ms-auto">Add New</Link>
              </Col>
          </Row>
        </div>
        <CustomTables
              tableTitles={tableHeader}
            >     
              {
                mealTableData.map((item, index) => {
                  return (
                    <tr key={index}>
                      <td>{item.id}</td>
                      <td>{item.mealType}</td>
                      <td>{item.mealTime}</td>
                      <td>{item.addedOn}</td>
                      <td>
                        <span className={`status-tag ${item.status ? 'green-tag' : 'red-tag'}`}>
                          {item.status ? 'Active' :  'Inactive'}
                        </span>
                      </td>
                      <td>
                      <Dropdown>
                        <Dropdown.Toggle variant="" id="dropdown-basic">
                            <FontAwesomeIcon icon={faEllipsisV} />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            <Dropdown.Item as={Link} to={`/meal-plans/meal-details/${item.id}`}><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                            {item.status ?
                              <Dropdown.Item as={Link} onClick={showInActiveMeal}><FontAwesomeIcon icon={faBan} />Mark as Inactive</Dropdown.Item> :           
                              <Dropdown.Item as={Link} onClick={showActiveMeal}><FontAwesomeIcon icon={faCheck} />Mark as Active</Dropdown.Item>
                            }
                            <Dropdown.Item as={Link} to={`/meal-plans/edit-meal-plan/${item.id}`}><FontAwesomeIcon icon={faPencil} />Edit</Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                      </td>
                    </tr>
                  );
                })
               }
            </CustomTables>
      </section>
      {/* Student Active Modal  */}    
    <CustomModal
        show={activeMeal}
        onHide={hideModal}  


        title="Active"
        text='Are you sure you mark Plan as active?'
    />
    <CustomModal
        show={activeMealConfirm}
        onHide={hideModal}  

        title="Active"
        text='Plan has been marked as active'
        success
    />


    {/* Stdent InActive Modal  */}
    <CustomModal
        show={inActiveMeal}
        onHide={hideModal}


        title="Inactive"
        text='Are you sure you mark Plan as Inactive?'
    />
    <CustomModal
        show={inActiveMealConfirm}
        onHide={hideModal}  
        onSuccessAction={hideModal}

        title="Inactive"
        text='Plan has been marked as active'
        success
    />
    </TutorLayout>

    </>
  );
};

export default MealPlan;