import {React, useState, useEffect} from "react";
import { Link } from "react-router-dom";
import TutorLayout from '../../../Layouts/TutorLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import { coursesData } from "./Data/data";


import './styles.css'

const LmsCourses = (props) => { 

    const [coursesTableData, setCourseTableData] = useState([]);

    useEffect(() => {
        setCourseTableData(coursesData);
    }, []);
    
    const tableHeader = [
      "S.No.",
      "Course Title",
      "No. Of Studnets",
      "Date",
      "Status",
      "Action",
  ];

  return (
    <>
    <TutorLayout>
        <section className="course-page">
            <div className="page-title mb-0">
                <div className="row">
                    <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center">
                        <h2 className="">Courses</h2>
                        <Link to="#/" className="btn btn-primary ms-auto">Export CSV</Link>
                    </div>
                </div>
            </div>
            <CustomTables
                tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
            >
                {coursesTableData.map((item, index) => (
                <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.tutorName}</td>
                    <td>{item.students}</td>
                    <td>{item.date}</td>
                    <td>
                    <span className={`status-tag ${item.status ? 'green-tag' : 'yellow-tag'}`}>
                        {item.status ? 'Active' :  'In progress'}
                    </span>
                    </td>
                    <td>
                    <Link to={`/courses/course-details/${item.id}`} className="text-decoration-underline">View</Link>
                    </td>
                </tr>
                ))}
            </CustomTables>
        </section>
    </TutorLayout>
    </>
  );
};

export default LmsCourses;