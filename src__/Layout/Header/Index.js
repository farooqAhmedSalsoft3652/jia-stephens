import React from 'react'
import { NavLink , } from 'react-router-dom';
import Nav from 'react-bootstrap/Nav';
import Dropdown from 'react-bootstrap/Dropdown';
import ListGroup from 'react-bootstrap/ListGroup';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { images } from "../../Assets/Index";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell } from '@fortawesome/free-regular-svg-icons'
import { faChevronDown, faBars } from '@fortawesome/free-solid-svg-icons'

import { FaBeer  } from "react-icons/fa";




import './styles.css'


const Header = (props) => {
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
                        <a className="navbar-brand p-0" href="dashboard.php">
                            <img src={images.logo} className="brand-logo img-fluid" alt="stack admin logo" />
                        </a>
                      </li>
                      <li className="nav-item d-md-none align-self-center pe-3">
                          <a className="nav-link open-navbar-container p-0" data-bs-toggle="collapse" data-bs-target="#navbar-mobile"><i className="fa fa-ellipsis-v"></i></a>
                      </li>
                  </ul>
              </div>

              <div className="navbar-container flex-grow-1 align-self-center">
                  <div className="collapse navbar-collapse" id="navbar-mobile">
                    <ListGroup bsPrefix="nav navbar-nav ms-auto justify-content-end d-flex" as="ul">
                        <ListGroup.Item as="li" className='dropdown-notification nav-item d-flex align-self-center'>
                            <Dropdown>
                                <Dropdown.Toggle variant="" className='after-none' id="dropdown-basic">
                                    <FontAwesomeIcon icon={faBell} />
                                    <span className="badge">5</span>
                                </Dropdown.Toggle>

                                <Dropdown.Menu align="end">
                                    <Card>
                                        <Card.Header className='bg-transparent'><h6 className='mb-1'>Notifications</h6></Card.Header>
                                        <Card.Body className='scrollable-container media-list'>
                                            <div className="media d-flex">
                                                <div className="media-left flex-shrink-0 align-self-top"><i className="fas fa-bell"></i></div>
                                                <div className="media-body flex-grow-1">
                                                    <a href="javascript:void(0)">
                                                        <h6 className="media-heading">New user has been registered on the platform</h6>
                                                        <small>
                                                        Dec19, 2020
                                                            <time className="time-meta" datetime="2015-06-11T18:29:20+08:00">2 hrs ago</time>
                                                        </small>
                                                    </a>
                                                </div>
                                            </div>
                                        </Card.Body>
                                        <Card.Footer className="bg-transparent text-center">
                                            <Nav.Link href='/notification'>View All</Nav.Link>
                                        </Card.Footer>
                                    </Card>
                                </Dropdown.Menu>
                            </Dropdown>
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
                                    <Dropdown.Item href="#/action-1"><i className="fa fa-user"></i>Profile</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2"><i className="fa fa-power-off"></i>Logout</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </ListGroup.Item>
                        <ListGroup.Item as="li" className='nav-item align-self-center ms-2'>
                            <Button className="menu-toggle" variant="" size="" onClick={props.toggleSideNav}>
                                    <FontAwesomeIcon icon={faBars} />
                            </Button>

                        {/* <Button className="menu-toggle" variant="" size="">
                                <FontAwesomeIcon icon={faBars} />
                        </Button> */}



                            {/* <a className="nav-link nav-menu-main menu-toggle hidden-xs is-active" href="#"><i className="ft-menu"></i></a> */}
                        </ListGroup.Item>
                    </ListGroup>

                      {/* <ul className="nav navbar-nav ms-auto justify-content-end">
                          <li className="dropdown dropdown-notification nav-item d-flex">
                              <a className="nav-link nav-link-label align-self-center mt-0" href="#" data-bs-toggle="dropdown" aria-expanded="true">
                                  <i className="far fa-bell"></i> <span className="badge badge-pill badge-default badge-danger badge-default badge-up">5</span> </a>
                              <ul className="dropdown-menu dropdown-menu-end me-3 me-md-0 ms-3 ms-md-0">
                                  <li className="dropdown-menu-header">
                                      <h6 className="dropdown-header text-start fw-bold mb-2">Notifications</h6>
                                  </li>
                                  <li className="scrollable-container media-list ps-container ps-theme-dark">
                                      <a href="javascript:void(0)">
                                          <div className="media d-flex">
                                              <div className="media-left flex-shrink-0 align-self-top"><i className="fas fa-bell"></i></div>
                                              <div className="media-body flex-grow-1">
                                                  <h6 className="media-heading">New user has been registered on the platform</h6>
                                                  <small>
                                                      <a href="javascript:void();">Dec19, 2020</a>
                                                      <time className="time-meta" datetime="2015-06-11T18:29:20+08:00">2 hrs ago</time>
                                                  </small>
                                              </div>
                                          </div>
                                      </a>
                                      <a href="javascript:void(0)">
                                          <div className="media d-flex">
                                              <div className="media-left flex-shrink-0 align-self-top"><i className="fas fa-bell"></i></div>
                                              <div className="media-body flex-grow-1">
                                                  <h6 className="media-heading">New user has been registered on the platform</h6>
                                                  <small>
                                                      <a href="javascript:void();">Dec19, 2020</a>
                                                      <time className="time-meta" datetime="2015-06-11T18:29:20+08:00">2 hrs ago</time>
                                                  </small>
                                              </div>
                                          </div>
                                      </a>
                                      <a href="javascript:void(0)">
                                          <div className="media d-flex">
                                              <div className="media-left flex-shrink-0 align-self-top"><i className="fas fa-bell"></i></div>
                                              <div className="media-body flex-grow-1">
                                                  <h6 className="media-heading">New user has been registered on the platform</h6>
                                                  <small>
                                                      <a href="javascript:void();">Dec19, 2020</a>
                                                      <time className="time-meta" datetime="2015-06-11T18:29:20+08:00">2 hrs ago</time>
                                                  </small>
                                              </div>
                                          </div>
                                      </a>
                                      <a href="javascript:void(0)">
                                          <div className="media d-flex">
                                              <div className="media-left flex-shrink-0 align-self-top"><i className="fas fa-bell"></i></div>
                                              <div className="media-body flex-grow-1">
                                                  <h6 className="media-heading">New user has been registered on the platform</h6>
                                                  <small>
                                                      <a href="javascript:void();">Dec19, 2020</a>
                                                      <time className="time-meta" datetime="2015-06-11T18:29:20+08:00">2 hrs ago</time>
                                                  </small>
                                              </div>
                                          </div>
                                      </a>
                                      <a href="javascript:void(0)">
                                          <div className="media d-flex">
                                              <div className="media-left flex-shrink-0 align-self-top"><i className="fas fa-bell"></i></div>
                                              <div className="media-body flex-grow-1">
                                                  <h6 className="media-heading">New user has been registered on the platform</h6>
                                                  <small>
                                                      <time href="javascript:void();">Dec19, 2020</time>
                                                      <time className="time-meta" datetime="2015-06-11T18:29:20+08:00">2 hrs ago</time>
                                                  </small>
                                              </div>
                                          </div>
                                      </a>
                                  </li>
                                  <li className="dropdown-menu-footer">
                                      <a className="dropdown-item text-center" href="notifications.php">View All</a>
                                  </li>
                              </ul>
                          </li>
                          
                          <li className="dropdown dropdown-user nav-item">
                            
                              <a className="dropdown-toggle nav-link dropdown-user-link" href="#" data-bs-toggle="dropdown">
                                  <span className="avatar avatar-online">
                                  <img src={images.avatarImage} alt="avatar" /> </span>
                                  <span className="user-name fw-medium">Jogn Max</span>
                              </a>
                              <div className="dropdown-menu dropdown-menu-right me-3 me-md-0 ms-3 ms-md-0">
                                  <a className="dropdown-item" href="profile.php"><i className="fa fa-user"></i>Profile</a>
                                  <a className="dropdown-item" href="javascript:void(0);" data-bs-toggle="modal" data-bs-target=".profile-logout"><i className="fa fa-power-off"></i>Logout</a>
                              </div>
                          </li>
                          <li className="nav-item align-self-center">
                              <a className="nav-link nav-menu-main menu-toggle hidden-xs is-active" href="#"><i className="ft-menu"></i></a>
                          </li>
                      </ul> */}
                  </div>
              </div>
          </div>
      </nav>
    </div>
    </>
  )
}

export default Header