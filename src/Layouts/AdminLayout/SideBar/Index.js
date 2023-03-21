import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import Nav from 'react-bootstrap/Nav';
import { images } from "../../../Assets/Index";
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
                onSelect={(selectedKey) => alert(`selected ${selectedKey}`)} as="ul" className='navigation navigation-main d-block'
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
                        <NavLink to="/courses" className='mm-next'>
                            <i className="fa"><img src={images.iconCourse} alt="" /></i>
                            <span className="menu-title" data-i18n="">Courses</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/tutors" className='mm-next'>
                            <i className="fa"><img src={images.iconTutor} alt="" /></i>
                            <span className="menu-title" data-i18n="">Tutors</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/reports" className='mm-next'>
                            <i className="fa"><img src={images.iconreport} alt="" /></i>
                            <span className="menu-title" data-i18n="">Reports</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/payments" className='mm-next'>
                            <i className="fa"><img src={images.iconPay} alt="" /></i>
                            <span className="menu-title" data-i18n="">Payment Logs</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/categories" className='mm-next'>
                            <i className="fa"><img src={images.iconCategory} alt="" /></i>
                            <span className="menu-title" data-i18n="">Categories</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/queries" className='mm-next'>
                            <i className="fa"><img src={images.iconQueries} alt="" /></i>
                            <span className="menu-title" data-i18n="">Queries</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/notice-board" className='mm-next'>
                            <i className="fa"><img src={images.iconNoticBoard} alt="" /></i>
                            <span className="menu-title" data-i18n="">Notice Board</span>
                        </NavLink>
                    </Nav.Item>
                </Nav>
                </div>
            </div>
        </div>
    </>
  )
}

export default SideBar
