import { useEffect } from "react";
import {React, useState} from "react";
import {Link, useNavigate, useParams } from "react-router-dom";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Layout from '../../../Layouts/AdminLayout/Layout'
import MainButton from "../../../Components/Buttons/MainButton";
import CustomTables from "../../../Components/Table/CustomTables";
import { tutorData } from "./Data/data";
import './index.css'



const TutorCourses = () => { 
    
    const navigate = useNavigate()
    
    const {userId} = useParams()
    // console.log("id,userid",userId);

    //   const filteredState = tutorData.filter((ele) => {
    //     console.log("ele",ele)
    //     return userId==ele.id
    //     });

    //     console.log("FilteredState", filteredState);

     // Data Table 
     const [tableData, setData] = useState([]);
  
     useEffect(() => {
        tutorData.forEach(tutorcor => {
           if(userId == tutorcor.id){
            setData(tutorcor)
            //console.log("data",tutorcor)
           }
        });
     }, []);

    const tableHeader = [
      "S.No.",
      "Course Title",
      "Total Student",
      "Added On",
      "Status",
      "Action",
  ];


   return (
    <>
    <Layout>
      <section className="tutor-course-page">
          <div className="page-title mb-0">
              <div className="row">
                  <div className="col-12 col-sm-12 mb-3 d-md-flex align-items-center d-flex">
                      <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Tutor Courses</h2>
                      <MainButton
                      type="button"
                      btnText="Export CSV"
                      btnClass="btn-primary ms-auto"
                      />
                  </div>
              </div>
          </div>
      
          <CustomTables
            tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
            >    
              {tableData.courses ? (
                  
                    tableData?.courses?.map((value, index) => {
                      return (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{value.courseTitle}</td>
                          <td>{value.totalStudent}</td>
                          <td>{value.addedOn}</td>
                          <td>
                          <span className={`status-tag ${value.status=="completed" ? 'green-tag' :
                            value.status=='inprogress' ? 'yellow-tag':
                            value.status =='incompleted' ? 'yellow-tag' :
                            ''} `}>
                              {value.status}
                          </span>
                          
                            {/* <span className={`status-tag ${value.status.replace(/\s/g, "")}-tag`}>
                              {(() => {
                                switch (value.status) {
                                  case "completed":   return value.status;
                                  case "in progress": return value.status;
                                  case "pendding":  return value.status;
                                }
                              })()}
                            </span> */}
                          </td>
                          <td>
                            <Link to={() => navigate('#/')}>View</Link>
                          </td>
                        </tr>
                      );
                    })
              ): "" }
        
        
  {/* filteredState.map((item, index) => ( 
                <tr key={item.id}>
                {item.courses.map((item1, index) => (
                <td key={index}>{item1.courseTitle}</td>
              ))}         
                </tr>
              ))

            } */}
          </CustomTables>  
      </section>
    </Layout>
    </>
  );
};

export default TutorCourses;