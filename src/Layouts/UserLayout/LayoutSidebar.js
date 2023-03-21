import React, { useEffect } from 'react';
import SideBarLms from './SideBarLms';
import HeaderLms from './HeaderLms/index'; 
import { useState } from 'react';
const LayoutSidebar = ({ children }) => {

  const[expanded, setExpanded] = useState(true);
    
    function toggleSideNav(e){
      setExpanded(!expanded)
    }

  useEffect(() => {
    if(window.innerWidth <= 991){
      setExpanded(!expanded)
    }
    else{
       setExpanded(expanded)
    }
    function handleResize(){
        if(window.innerWidth <= 991){
          setExpanded(!expanded)
        }
        else{
          setExpanded(expanded)
        }
    }
    window.addEventListener('resize', handleResize)
},[]);


  return (
    <>
        <HeaderLms toggleSideNav={toggleSideNav} />
        <div className= {`${expanded ? 'true ' : 'false body-expanded '}app-content content`}>
            <SideBarLms />
            <div className="content-wrapper">
              <div className="content-body bg-white rounded-10 shadow-sm p-4 p-lg-4 p-xxl-5">
                {children}
              </div>
            </div>
        </div>
    </>
  )
}

export default LayoutSidebar;
