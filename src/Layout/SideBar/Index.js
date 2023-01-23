import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Nav from 'react-bootstrap/Nav';
import { images } from "../../Assets/Index";
import './styles.css'



const SideBar = () => {
  return (
      <>
      {/* <Nav.Link href="/home"> <i>sa</i> Active 123</Nav.Link>
      <Link to="/notification">test</Link> */}

        <div id="sidebar-wrapper">
            <div className="main-menu menu-fixed menu-light menu-accordion" data-scroll-to-active="true">
                <div className="main-menu-content">

                <Nav
                activeKey="/home"
                onSelect={(selectedKey) => alert(`selected ${selectedKey}`)} as="ul" className='navigation navigation-main flex-column'
                >    
                    <Nav.Item as="li">
                    {/* <Link to='/dashboard'>Test</Link> */}
                        <NavLink to="/dashboard" className='mm-next'>
                            <i className="fa"><img src={images.iconDashboard} alt="" /></i>
                            <span className="menu-title" data-i18n="">Dashboard</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/students" className='mm-next'>
                            <i className="fa"><img src={images.iconStudent} alt="" /></i>
                            <span className="menu-title" data-i18n="">Students</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/home" className='mm-next'>
                            <i className="fa"><img src={images.iconCourse} alt="" /></i>
                            <span className="menu-title" data-i18n="">Courses</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/home" className='mm-next'>
                            <i className="fa"><img src={images.iconTutor} alt="" /></i>
                            <span className="menu-title" data-i18n="">Tutors</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/home" className='mm-next'>
                            <i className="fa"><img src={images.iconreport} alt="" /></i>
                            <span className="menu-title" data-i18n="">Reports</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/home" className='mm-next'>
                            <i className="fa"><img src={images.iconPay} alt="" /></i>
                            <span className="menu-title" data-i18n="">Payment Logs</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/home" className='mm-next'>
                            <i className="fa"><img src={images.iconCategory} alt="" /></i>
                            <span className="menu-title" data-i18n="">Categories</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/home" className='mm-next'>
                            <i className="fa"><img src={images.iconQueries} alt="" /></i>
                            <span className="menu-title" data-i18n="">Queries</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/home" className='mm-next'>
                            <i className="fa"><img src={images.iconNoticBoard} alt="" /></i>
                            <span className="menu-title" data-i18n="">Notice Board</span>
                        </NavLink>
                    </Nav.Item>
                </Nav>

                    {/* <ul className="navigation navigation-main" id="main-menu-navigation" data-menu="menu-navigation">
                        <Link to="/notification">test</Link>
                        


                        <li className="nav-item"><a href="dashboard.php" className="mm-next"><i className="fa"><img src="../assets/images/nav-icon-dashboard.png" alt="" /></i><span className="menu-title" data-i18n="">Dashboard</span></a></li>
                        <li className="nav-item ">
                            <a href="users.php" className="mm-next"><i className="fa"><img src="../assets/images/nav-icon-user.png" alt="" /></i><span className="menu-title" data-i18n="">User Management</span></a>
                        </li>
                        <li className="nav-item ">
                            <a href="manage-photographer.php" className="mm-next"><i className="fa"><img src="../assets/images/nav-iocn-camera.png" alt="" /></i><span className="menu-title">Photographer Management</span></a>
                        </li>
                        <li className="nav-item ">
                            <a href="manage-category.php" className="mm-next"><i className="fa"><img src="../assets/images/nav-icon-category.png" alt="" /></i><span className="menu-title" data-i18n="">Category Management</span></a>
                        </li>
                        <li className="nav-item ">
                            <a href="manage-payments.php" className="mm-next"><i className="fa"><img src="../assets/images/nav-icon-credit-card.png" alt="" /></i><span className="menu-title" data-i18n="">Payment Management</span></a>
                        </li>
                        <li className="nav-item ">
                            <a href="feedback-manage.php" className="mm-next"><i className="fa"><img src="../assets/images/nav-icon-feedback.png" alt="" /></i><span className="menu-title" data-i18n="">Feedback mangement</span></a>
                        </li>
                        <li className="nav-item">
                            <a href="bookings-logs.php" className="mm-next"><i className="fa"><img src="../assets/images/nav-icon-notes.png" alt="" /></i><span className="menu-title" data-i18n="">Booking Log</span></a>
                        </li>
                        <li className="nav-item">
                            <a href="review-management.php" className="mm-next"><i className="fa"><img src="../assets/images/nav-icon-review.png" alt="" /></i><span className="menu-title" data-i18n="">Review & Rating</span></a>
                        </li>
                    </ul> */}
                </div>
            </div>
        </div>
    </>
  )
}

export default SideBar
