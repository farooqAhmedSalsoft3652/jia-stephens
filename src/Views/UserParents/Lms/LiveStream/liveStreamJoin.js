import React, { useEffect, useState } from 'react'
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar';
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { images } from '../../../../Assets/Index';
import { useNavigate, useParams } from 'react-router-dom';
import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import MainButton from '../../../../Components/Buttons/MainButton';
import { CustomModal } from '../../../../Components/Modal';
import { streamData } from "./Data";


const LiveStreamJoin = () => {

    const navigate = useNavigate()

    {/* Modal Init  */}

    const [leaveStreamModal, setLeaveStreamModal] = useState(false);

    const {streamId} = useParams();

    const [liveStream, setLiveStream] = useState({})
    
    useEffect(()=>{
        streamData.forEach((item)=>{
            if (streamId == item.id )
            setLiveStream(item)
        })
    },[])

    // Modal Show Action
    const showModal = (e) => {
        e.preventDefault()
        setLeaveStreamModal (true)
      }

      // Modal Close Action
      const hideModal = () => {
        setLeaveStreamModal (false)
      }
      // Modal On Success Action
      const onConfirm = (e) => {
        e.preventDefault()
        setLeaveStreamModal(false)
        navigate(`/lms/live-stream/`)
      }
      
  return (
    <>
        <LayoutSidebar>
            <section className='livestream-page'>
                <div className="page-title mb-3">
                    <Row>
                        <Col sm={12}>
                            <h2 className="mb-0"><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} /></h2>
                        </Col>
                    </Row>
                </div> 
                <Row>
                    <Col sm={12}>
                        <img src={images.liveStreamScreen} alt="" className='w-100' />
                    </Col>
                    <Col sm={12} className="text-end mt-4">
                        <MainButton
                        type="button"
                        btnText="Leave"
                        btnClass="btn btn-secondary"
                        onClick={showModal}
                        />
                    </Col>
                </Row>
            </section>
        </LayoutSidebar>

         {/* Leave Live Stream Modal  */}
            <CustomModal
            show={leaveStreamModal}
            onHide={hideModal}

            onConfirm={onConfirm}
            title="Leave"
            text='Are you sure you wish to leave live stream?'
            />
    </>
  )
}

export default LiveStreamJoin