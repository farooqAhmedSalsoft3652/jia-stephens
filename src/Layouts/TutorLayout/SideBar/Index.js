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
                        <NavLink to="/notice-board" className='mm-next'>
                            <i className="fa"><img src={images.iconNoticBoard} alt="" /></i>
                            <span className="menu-title" data-i18n="">Notice Board</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/courses" className='mm-next'>
                            <i className="fa"><img src={images.iconCourse} alt="" /></i>
                            <span className="menu-title" data-i18n="">My Courses</span>
                        </NavLink>
                    </Nav.Item>
                    <Nav.Item as="li">
                        <NavLink to="/reports" className='mm-next'>
                            <i className="fa"><img src={images.iconreport} alt="" /></i>
                            <span className="menu-title" data-i18n="">Reports</span>
                        </NavLink>
                    </Nav.Item>


                    <Nav.Item as="li">
                        <NavLink to="/meal-plans" className='mm-next'>
                            <i className="fa"><img src={images.mealIcon} alt="" /></i>
                            <span className="menu-title" data-i18n="">Meal Plans</span>
                        </NavLink>
                    </Nav.Item>
                    
                    <Nav.Item as="li">
                        <NavLink to="/live-stream" className='mm-next'>
                            <i className="fa"><img src={images.streamIcon} alt="" /></i>
                            <span className="menu-title" data-i18n="">Live Stream</span>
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
