import React, {useState} from 'react'
import Dropdown from 'react-bootstrap/Dropdown';
import ListGroup from 'react-bootstrap/ListGroup';

import { Link, useNavigate } from 'react-router-dom';

import Button from 'react-bootstrap/Button';
import { images } from "../../Assets/Index";
import CustomModal from "../../Components/Modal";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown, faBars, faUser, faPowerOff, faXmark } from '@fortawesome/free-solid-svg-icons'
import  notifications  from '../../Data/NotiData';
import {NotificationCard} from '../../Components/Notifications/NotificationCard';

import Modal from 'react-bootstrap/Modal';
import Lottie from "lottie-react";

import './styles.css'


const Header = (props) => {
    const [notiData,  setNotiData] = useState(notifications)
    const navigate = useNavigate()
    ;
    console.log("Noti Data", props.notiread)

    // Modal Start
  const [modalShow, setModalShow] = useState(false);
  const showModal = (e) => {
    e.preventDefault()
    setModalShow (true)
  }
  const hideModal = () => {
    setModalShow (false)
  }


    // Modal Profile Update
  const logoutModal = (e) => {
    e.preventDefault()
    setModalShow(false)
    navigate('/')
  }

    
  return (
    <>
    <div id="header">
      <nav className="header-navbar navbar-expand-md navbar navbar-with-menu fixed-top navbar-light navbar-border">
          <div className="navbar-wrapper w-100 d-md-flex">
              <div className="navbar-header d-flex">
                  <ul className="nav navbar-nav flex-row flex-grow-1 d-flex">
                      <li className="nav-item d-md-none align-self-center ps-3">
                          <a className="nav-link menu-toggle hidden-xs p-0" href="#"><i className="ft-menu font-large-1"></i></a>
                      </li>
                      <li className="nav-item align-self-center flex-grow-1 text-center">
                       <Link to="/dashboard">
                            <img src={images.adminLogo} className="brand-logo img-fluid" alt="stack admin logo" />
                        </Link>
                      </li>
                      <li className="nav-item d-md-none align-self-center pe-3">
                        <a className="nav-link open-navbar-container p-0" data-bs-toggle="collapse" data-bs-target="#navbar-mobile">
                            <i className="fa fa-ellipsis-v"></i>
                        </a>
                      </li>
                  </ul>
              </div>

              <div className="navbar-container flex-grow-1 align-self-center">
                  <div className="collapse navbar-collapse" id="navbar-mobile">
                    <ListGroup bsPrefix="nav navbar-nav ms-auto justify-content-end d-flex" as="ul">
                        <ListGroup.Item as="li" className='dropdown-notification nav-item d-flex align-self-center'>
                            <NotificationCard notiData={notiData} notiread={"false"} />
                        </ListGroup.Item>

                        <ListGroup.Item as="li" className='dropdown-user nav-item'>
                            <Dropdown>
                                <Dropdown.Toggle className='after-none' variant="" id="dropdown-basic">
                                    <span className="avatar avatar-online">
                                    <img src={images.avatarImage} alt="avatar" /> </span>
                                    <span className="user-name fw-medium">Jogn Max</span>
                                    <FontAwesomeIcon className='ms-2' icon={faChevronDown}></FontAwesomeIcon>
                                </Dropdown.Toggle>

                                <Dropdown.Menu  align="end">
                                    <Dropdown.Item
                                        as={Link}
                                        to="/profile">
                                        <FontAwesomeIcon icon={faUser} />Profile</Dropdown.Item>
                                    <Dropdown.Item onClick={showModal} ><FontAwesomeIcon icon={faPowerOff} />Logout</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </ListGroup.Item>
                        <ListGroup.Item as="li" className='nav-item align-self-center ms-2'>
                            <Button className="menu-toggle" variant="" size="" onClick={props.toggleSideNav}>
                                    <FontAwesomeIcon icon={faBars} />
                            </Button>
                            {/* <a className="nav-link nav-menu-main menu-toggle hidden-xs is-active" href="#"><i className="ft-menu"></i></a> */}
                        </ListGroup.Item>
                    </ListGroup>
                  </div>
              </div>
          </div>
      </nav>
    </div>

    {/* Logout  Modal  */}
    <CustomModal
        show={modalShow}
        onHide={hideModal}
       >
          <Modal.Header>
              <Modal.Title id="contained-modal-title-vcenter"></Modal.Title>
              <button type="button" className="btn close" onClick={hideModal}>
                <FontAwesomeIcon icon={faXmark}></FontAwesomeIcon> 
              </button>
            </Modal.Header>
            <Modal.Body className='px-5'>
              <Lottie className="mx-auto lottie-animation question-icon" animationData={images.questionMark} loop={true} />
              <h3 className="modal-title text-center mb-2 fw-medium position-relative">Logout</h3>
              <h6 className="modal-title text-center mb-0 position-relative">Are you sure you want to logout of your account?</h6>
          </Modal.Body>
          <Modal.Footer className='border-0 pt-4 pb-4 text-center d-flex justify-content-center flex-column flex-sm-row align-items-stretch'>
              <Button variant="outline-primary" onClick={logoutModal}>Confirm</Button>
              <Button variant="secondary" onClick={hideModal}>Cancel</Button>
          </Modal.Footer>
      </CustomModal>

    </>
  )
}

export default Header