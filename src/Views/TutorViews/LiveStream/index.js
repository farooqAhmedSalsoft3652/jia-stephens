import React, { useEffect, useState } from 'react'
import TutorLayout from '../../../Layouts/TutorLayout/Layout';
import { Link } from 'react-router-dom';
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import CustomTables from "../../../Components/Table/CustomTables";
import { streamData } from "./Data";
import './styles.css'
import { CustomModal } from '../../../Components/Modal';



const LiveStream = () => {

  const [liveModal, setLiveModal] = useState(false);

      // Modal Show Action
      const showModal = (e) => {
        e.preventDefault()
        setLiveModal (true)
      }

      // Modal Close Action
      const hideModal = () => {
        setLiveModal (false)
      }



  const [streamTableData, setStreamData] = useState([]);

    useEffect(() => {
        setStreamData(streamData);
    }, []);
    
    const tableHeader = [
      "S.No.",
      "Course Title",
      "No. Of Studnets",
      "Last Live On",
      "Status",
      "Action",
  ];


  return (
    <>
    <TutorLayout>
      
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
                    <td>{item.studnetsCount}</td>
                    <td>{item.lastLiveOn}</td>
                    <td>
                    <span className={`${item.status ? 'text-green' : 'text-danger'}`}>
                        {item.status ? 'Live' :  'Not Live'}
                    </span>
                    </td>
                    <td>
                      {item.action ?
                      <Link to={`/live-stream/stream-join/${item.id}`} className="text-decoration-underline text-green">Join </Link>
                    :
                    <Link to="#/" onClick={showModal} className="text-decoration-underline text-danger">Start Live</Link>
                      }
                    </td>
                </tr>
                ))}
            </CustomTables>

            {/* Leave Live Stream Modal  */}
            <CustomModal
            show={liveModal}
            onHide={hideModal}

            title="Start Live"
            text='Are you sure you wish to start live stream'
            />

      </section>
    </TutorLayout>
    </>
  )
}
export default LiveStream