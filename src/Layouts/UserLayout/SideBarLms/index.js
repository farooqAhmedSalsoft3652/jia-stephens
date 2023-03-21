import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Nav from 'react-bootstrap/Nav';
import { images } from "../../../Assets/Index";
// import './vertical-menu.css'
import './styles.css'

const SideBarLms = () => {
  return (
      <>
      {/* <Nav.Link href="/home"> <i>sa</i> Active 123</Nav.Link>
      <Link to="/notification">test</Link> */}

        <div id="sidebar-wrapper">
            <div className="main-menu menu-fixed menu-light menu-accordion" data-scroll-to-active="true">
                <div className="main-menu-content">
                <Nav
                activeKey="/home"
                onSelect={(selectedKey) => alert(`selected ${selectedKey}`)} as="ul" className='navigation navigation-main d-block'
                >    
                    <Nav.Item as="li">
                    {/* <Link to='/dashboard'>Test</Link> */}
                        <NavLink to="/lms/dashboard" className='mm-next'>
                            <i className="fa"><img src={images.iconDashboard} alt="" /></i>
                            <span className="menu-title" data-i18n="">Dashboard</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/lms/progress" className='mm-next'>
                            <i className="fa"><img src={images.iconStudent} alt="" /></i>
                            <span className="menu-title" data-i18n="">My Progress</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/lms/courses" className='mm-next'>
                            <i className="fa"><img src={images.iconCourse} alt="" /></i>
                            <span className="menu-title" data-i18n="">My Courses</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/lms/payments" className='mm-next'>
                            <i className="fa"><img src={images.iconTutor} alt="" /></i>
                            <span className="menu-title" data-i18n="">Payment Logs</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/lms/profile" className='mm-next'>
                            <i className="fa"><img src={images.iconreport} alt="" /></i>
                            <span className="menu-title" data-i18n="">My Profile</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/lms/live-stream" className='mm-next'>
                            <i className="fa"><img src={images.streamIcon} alt="" /></i>
                            <span className="menu-title" data-i18n="">Live Stream</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/lms/notification" className='mm-next'>
                            <i className="fa"><img src={images.iconCategory} alt="" /></i>
                            <span className="menu-title" data-i18n="">Notifications</span>
                        </NavLink>
                    </Nav.Item>
                </Nav>
                </div>
            </div>
        </div>
    </>
  )
}

export default SideBarLms
