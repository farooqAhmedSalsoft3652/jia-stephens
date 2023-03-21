import React, { useEffect, useState } from 'react'
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar';
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faTimesCircle } from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { streamData } from "./Data";

const LiveStreamView = () => {

    const navigate = useNavigate()
    
    const [liveStream, setLiveStream] = useState({})

    const {streamId} = useParams();

    useEffect(()=>{
        streamData.forEach((item)=>{
            if (streamId === item.id )
            setLiveStream(item)
        })
    },[])
    
  return (
    <>
    <LayoutSidebar>
        <section className='livestream-page'>
            <div className="page-title mb-3">
                <Row>
                    <Col sm={12}>
                        <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Live Stream</h2>
                    </Col>
                </Row>
            </div> 
            {
                liveStream.status ? (
                <div className="stream-card d-flex justify-content-center bg-blue">
                    <Row>
                        <Col sm={12} className="align-self-center text-center">
                            <h3 className='fw-bold mb-3'>Live Stream Started</h3>
                            <Link to="/lms/live-stream/stream-join" className='btn btn-primary'>Join</Link>
                        </Col>
                    </Row>
                </div>
                ) :
                (
                <div className="stream-card d-flex justify-content-center bg-blue">
                    <Row>
                        <Col sm={12} className="d-flex align-self-center">
                            <FontAwesomeIcon icon={faTimesCircle} />
                        </Col>
                    </Row>
                </div>
                
                )
            }
        </section>
    </LayoutSidebar>
    </>
  )
}
export default LiveStreamView