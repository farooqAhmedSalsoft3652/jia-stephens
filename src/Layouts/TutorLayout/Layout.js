import React, { useEffect } from 'react';
import SideBar from './SideBar/Index';
import Header from './Header/Index'; 
import './vertical-menu.css'
import { useState } from 'react';

const TutorLayout = ({ children }) => {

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
        <Header toggleSideNav={toggleSideNav} />
        <div className= {`${expanded ? 'true ' : 'false body-expanded '}app-content content`}>
            <SideBar />
            <div className="content-wrapper">
              <div className="content-body bg-white rounded-10 shadow-sm p-4 p-lg-4 p-xxl-5">
                {children}
              </div>
            </div>
        </div>
    </>
  )
}

export default TutorLayout;
