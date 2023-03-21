import React, { useState } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import ListGroup from 'react-bootstrap/ListGroup';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faSearch, faPowerOff, faChevronDown, faRightFromBracket, faBookmark, faChartBar } from '@fortawesome/free-solid-svg-icons';
import {faUser} from '@fortawesome/free-regular-svg-icons'
import Offcanvas from 'react-bootstrap/Offcanvas';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { images } from '../../../Assets/Index';
import MainButton from '../../../Components/Buttons/MainButton';
import  notifications  from '../.../../../../Data/NotiData';
import {NotificationCard} from '../../../Components/Notifications';
import { CustomModal } from '../../../Components/Modal';
import './styles.css';

const Header = (props) => {

  const [notiData,  setNotiData] = useState(notifications)
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const navigate = useNavigate();
  const handleClick =() => {
    navigate('/signup')
  }

  const [userLogin, setUserLogin] = useState(true);
  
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
        navigate('/home')
      }
    
      // Modal ON Confirm Action
      const onConfirm =() =>{
        setlogoutModal(false)
        setlogoutModalconfirm(true)
      }

  return (
    <>
    <header id="userHeader" className="w-100 z-inxed-2 w-100 bg-white">      

      <Navbar bg="light" variant="light">
        <Container>
          
            <Navbar.Brand as={Link} to="/">
              <img src={images.userLogo} alt="" />
            </Navbar.Brand>
            {/* <div className="mobile-nav d-lg-none">
              <Button variant="primary" className="menu-toggle" onClick={handleShow}>
                  <FontAwesomeIcon icon={faBars} />
              </Button>
            </div> */}

            <Offcanvas className="flex-grow-1" show={show} onHide={handleClose} responsive="lg">
              <Offcanvas.Header closeButton>
                <Offcanvas.Title></Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav as="ul" className="mx-auto">
                  <Nav.Item as="li">
                    <NavLink  className="nav-link" to="/">Home</NavLink>
                  </Nav.Item>
                  <Nav.Item as="li">
                    <NavLink className="nav-link" to="/course">Courses</NavLink>
                  </Nav.Item>
                  <Nav.Item as="li">
                    <NavLink className="nav-link" to="/faq">Faq</NavLink>
                  </Nav.Item>
                  <Nav.Item as="li">
                    <NavLink className="nav-link" to="/about-us">About Us</NavLink>
                  </Nav.Item>
                  <Nav.Item as="li">
                    <NavLink className="nav-link" to="/contact-us">Contact Us</NavLink>
                  </Nav.Item>
                </Nav>
              </Offcanvas.Body>
            </Offcanvas>
            {
              userLogin ? (
                  <Navbar.Collapse id="" className='flex-grow-1 flex-lg-grow-0 h-100'>
                    <ListGroup bsPrefix="nav navbar-nav ms-auto justify-content-end d-flex flex-row" as="ul">
                      <ListGroup.Item as="li" className='dropdown-notification nav-item d-flex align-self-center me-3'>
                          <NotificationCard key={notiData.id} notiData={notiData} notiread={"false"} />
                      </ListGroup.Item>

                      <ListGroup.Item as="li" className='dropdown-user nav-item'>
                          <Dropdown>
                              <Dropdown.Toggle className='after-none' variant="" id="dropdown-basic">
                                  <span className="avatar avatar-online">
                                  <img src={images.avatarImage} alt="avatar" /> </span>
                                  {/* <span className="user-name fw-medium me-2">Jogn Max</span> */}
                                  <FontAwesomeIcon className='ms-0' icon={faChevronDown}></FontAwesomeIcon>
                              </Dropdown.Toggle>

                              <Dropdown.Menu  align="end">
                                  <Dropdown.Item
                                      as={Link}
                                      to="/lms/dashboard">
                                      <FontAwesomeIcon icon={faChartBar} />Dashboard</Dropdown.Item>
                                  <Dropdown.Item
                                      as={Link}
                                      to="/profile">
                                      <FontAwesomeIcon icon={faBookmark} /> My Bookmarks</Dropdown.Item>
                                  <Dropdown.Item onClick={showModal} ><FontAwesomeIcon icon={faRightFromBracket} />Logout</Dropdown.Item>
                              </Dropdown.Menu>
                          </Dropdown>
                      </ListGroup.Item>
                    </ListGroup>
                  </Navbar.Collapse>
              ) : (
                <Nav as="ul" className="navbar-right flex-grow-1 flex-lg-grow-0 justify-content-end">
                  <Nav.Item as="li" className='searchBtn d-flex align-self-center'>
                    <FontAwesomeIcon icon={faSearch} />
                  </Nav.Item>
                  <Nav.Item as="li" className='searchBtn d-flex align-self-center d-md-none me-0'>
                    <Link to="/signup">
                      <FontAwesomeIcon icon={faUser} />
                    </Link>
                  </Nav.Item>
                  <Nav.Item as="li" className='d-none d-md-block'>
                    <MainButton
                    btnType="button"
                    btnText="Signup/login"
                    onClick={handleClick}
                    />
                  </Nav.Item>
                </Nav>
              )
            }
            <div className="mobile-nav d-lg-none ms-3">
              <Button variant="primary" className="menu-toggle" onClick={handleShow}>
                  <FontAwesomeIcon icon={faBars} />
              </Button>
            </div>
        </Container>
      </Navbar>
    </header>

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
      success
    />
    </>
  )
}

export default Header