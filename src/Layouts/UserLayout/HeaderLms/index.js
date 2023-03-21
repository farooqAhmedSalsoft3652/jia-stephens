import React, {useState} from 'react'
import Dropdown from 'react-bootstrap/Dropdown';
import ListGroup from 'react-bootstrap/ListGroup';

import { Link, useNavigate } from 'react-router-dom';

import Button from 'react-bootstrap/Button';
import { images } from "../../../Assets/Index";
import {CustomModal} from "../../../Components/Modal";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import { faChevronDown, faBars, faEllipsisV, faRightFromBracket } from '@fortawesome/free-solid-svg-icons';
import {faUser} from '@fortawesome/free-regular-svg-icons'

import  notifications  from '../../../Data/NotiData';
import {NotificationCard} from '../../../Components/Notifications';

import './styles.css'
import { Navbar } from 'react-bootstrap';


const HeaderLms = (props) => {
    const [notiData,  setNotiData] = useState(notifications)
    const navigate = useNavigate();

      // Modal Initialized
  const [logoutModal, setlogoutModal] = useState(false);
  const [logoutModalconfirm, setlogoutModalconfirm] = useState(false);

// Modal Show Action
  const showModal = (e) => {
    e.preventDefault()
    setlogoutModal (true)
  }
  
  // Modal Close Action
  const hideModal = () => {
    setlogoutModal (false)
    setlogoutModalconfirm(false)
  }

// Modal On Success Action
  const onSuccessAction = (e) => {
    e.preventDefault()
    setlogoutModal(false)
    navigate('/')
  }

  // Modal ON Confirm Action
  const onConfirm =() =>{
    setlogoutModal(false)
    setlogoutModalconfirm(true)
  }
   
  return (
    <>
    <div id="header">
    <Navbar className='header-navbar fixed-top' expand="md" variant="light">
      <div className="navbar-wrapper w-100 d-md-flex">
        <div className="navbar-header d-flex">
            <ul className="nav navbar-nav flex-row flex-grow-1 d-flex">
                <li className="nav-item d-md-none align-self-center ps-3">
                  <Button className="menu-toggle" variant="" size="" onClick={props.toggleSideNav}>
                    <FontAwesomeIcon icon={faBars} />
                  </Button>
                </li>
                <li className="nav-item align-self-center flex-grow-1 text-center">
                  <Navbar.Brand as={Link} to="/lms/dashboard">
                    <img src={images.adminLogo} className="brand-logo img-fluid" alt="admin logo" />
                  </Navbar.Brand>  
                </li>
                <li className="nav-item d-md-none align-self-center pe-3">
                  <Navbar.Toggle aria-controls="navbar-mobile" className='menu-toggle'>
                      <FontAwesomeIcon icon={faEllipsisV} />
                  </Navbar.Toggle>
                </li>
            </ul>
        </div>

        <div className="navbar-container flex-grow-1 align-self-center">
          <Navbar.Collapse id="navbar-mobile" className='navbar-mobile'>
            <ListGroup bsPrefix="nav navbar-nav ms-auto justify-content-end d-flex flex-row" as="ul">
              <ListGroup.Item as="li" className='dropdown-notification nav-item d-flex align-self-center me-3'>
                <Link to="/" className='btn btn-primary'>Back to web</Link>
              </ListGroup.Item>

              <ListGroup.Item as="li" className='dropdown-user nav-item'>
                <span className="avatar avatar-online">
                  <img src={images.avatarImage} alt="avatar" />
                </span>
              </ListGroup.Item>
              <ListGroup.Item as="li" className='nav-item d-none d-md-block d-lg-none align-self-center ms-2'>
                  <Button className="menu-toggle" variant="" size="" onClick={props.toggleSideNav}>
                    <FontAwesomeIcon icon={faBars} />
                  </Button>
              </ListGroup.Item>
            </ListGroup>
          </Navbar.Collapse>
        </div>
      </div>
    </Navbar>
    </div>

    {/* Logout  Modal  */}
    <CustomModal
      show={logoutModal}
      onHide={hideModal}
      onConfirm={onConfirm}

      title="Logout"
      text='Are you sure you want to logout of your account?'
    />

    {/* Logout Modal Confirm  */}
    <CustomModal
      show={logoutModalconfirm}
      onHide={hideModal}

      onSuccessAction={onSuccessAction}
      title="Logout"
      text='Successfully Logged Out'
    />
    </>
  )
}

export default HeaderLms