import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar';
import CustomTables from "../../../../Components/Table/CustomTables";
import { streamData } from "./Data";
import './styles.css'



const LmsMyProgress = () => {

  const [streamTableData, setStreamData] = useState([]);

    useEffect(() => {
        setStreamData(streamData);
    }, []);
    
    const tableHeader = [
      "S.No.",
      "Course Title",
      "Tutor Name",
      "Child Name",
      "Status",
      "Action",
  ];


  return (
    <>
    <LayoutSidebar>
      
      <section className='livestream-page'>
          <div className="page-title mb-3">
            <Row>
              <Col sm={12}>
                    <h2 className="">Live Stream</h2>
              </Col>
            </Row>
          </div> 
          <CustomTables
                tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
            >
                {streamTableData.map((item, index) => (
                <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.courseTitle}</td>
                    <td>{item.tutorName}</td>
                    <td>{item.childName}</td>
                    <td>
                    <span className={`${item.status ? 'text-green' : 'text-yellow'}`}>
                        {item.status ? 'Started' :  'Not Started'}
                    </span>
                    </td>
                    <td>
                    <Link to={`/lms/live-stream/stream-view/${item.id}`} className="text-decoration-underline">Join</Link>
                    </td>
                </tr>
                ))}
            </CustomTables>

        <Row>
          <Col sm={12}>

          </Col>
        </Row>
      </section>
    </LayoutSidebar>
    </>
  )
}
export default LmsMyProgress