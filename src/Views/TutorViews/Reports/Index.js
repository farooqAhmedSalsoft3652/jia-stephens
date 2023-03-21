import {React, useState, useEffect} from "react";
import { Link } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import TutorLayout from '../../../Layouts/TutorLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import { reportData } from "./Data/data";
import './index.css'

const Reports = (props) => { 
    const [tableData, setData] = useState([]);
  
    useEffect(() => {
      setData(reportData);
    }, []);
    
    const tableHeader = [
      "Tutor Name",
      "Category",
      "Student Name",
      "Date",
  ];
  return (
    <>
     <TutorLayout>
      <section className="queries-page">
        <div className="page-title mb-0">
            <div className="row">
                <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center">
                    <h2 className="">Reports</h2>
                    <div className="ms-auto">
                        <Button as={Link} to="#/" variant="primary" className="">Export Data</Button>
                        {/* <Link to="/test.com">test</Link> */}
                    </div>
                </div>
            </div>
        </div>

        <CustomTables
              tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
              >
            {tableData.map((item, index) => (
            <tr key={item.id}>
                <td>{item.tutorName}</td>
                <td>{item.catName}</td>
                <td>{item.studentName}</td>
                <td>{item.date}</td>
            </tr>
            ))}
        </CustomTables>
      </section>
    </TutorLayout>
    </>
  );
};

export default Reports;
