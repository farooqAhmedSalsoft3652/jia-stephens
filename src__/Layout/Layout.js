import React from 'react';
import SideBar from './SideBar/Index';
import Header from './Header/Index'; 
import './vertical-menu.css'
import { useState } from 'react';
const Layout = ({ children }) => {

  const[expanded, setExpanded] =useState(true);

  
  // const [myClass, setMyClass] = useState(true);
  // function toggleSideNav() {
  //   setMyClass(!myClass);
  // }

   // const [myClass, setMyClass] = useState(true);
    // function toggleSideNav() {
    //   setMyClass(!myClass);
    // }
    // <div className={`siteWrapper ${myClass ? '' : 'removeSideBar'}`}></div>

    
    function toggleSideNav(e){
      setExpanded(!expanded)
  }

  {
    console.log({ children })
  }

  return (
    <>
        <Header toggleSideNav={toggleSideNav} />
        <div className= {`${expanded ? '' : 'body-expanded '}app-content content`}>
            <SideBar />
            <div className="content-wrapper">
              <section id="configuration" className="dashboard">
                <div className="row">
                  <div className="col-12">
                    <div className="content-body bg-white rounded-10 shadow-sm p-4 p-lg-5">
                     {children}
                    </div>
                  </div>
                </div>
              </section>
            </div>
        </div>
    </>
  )
}

export default Layout;
