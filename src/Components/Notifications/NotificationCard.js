import React, {useState} from 'react'
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell as farBell  } from '@fortawesome/free-regular-svg-icons'
import { faBell } from '@fortawesome/free-solid-svg-icons'
import Dropdown from 'react-bootstrap/Dropdown';
import Card from 'react-bootstrap/Card';
import  notifications  from '../../Data/NotiData';

export const NotificationCard = () => {

    const [notiData,  setNotiData] = useState(notifications)
    
    console.log(notiData)
    // console.log("Noti Data",props.notiread)
  return (
    <>
    <Dropdown>
        <Dropdown.Toggle variant="" className='after-none' id="dropdown-basic">
            <FontAwesomeIcon icon={farBell} />
            <span className="badge">5</span>
        </Dropdown.Toggle>

        <Dropdown.Menu align="end">
            <Card>
                <Card.Header className='bg-transparent'><h6 className='mb-1'>Notifications</h6></Card.Header>
                <Card.Body className='scrollable-container media-list'>
                {
                    notiData.map((curElem) => {
                    return(
                        <>
                        <div className="media d-flex">
                            <div className="media-left flex-shrink-0 align-self-top">
                                <i className="icon">
                                    <FontAwesomeIcon icon={faBell} />
                                </i>
                            </div>
                            <div className="media-body flex-grow-1">
                                <a href="javascript:void(0)">
                                    <h6 className="media-heading">New user has been registered on the platform</h6>
                                    <small>
                                    Dec19, 2020
                                        <time className="time-meta" dateTime="2015-06-11T18:29:20+08:00">2 hrs ago</time>
                                    </small>
                                </a>
                            </div>
                        </div>
                        </>
                    )
                    })
                }                                
                </Card.Body>
                <Card.Footer className="bg-transparent text-center">
                    <Link className='dropdown-item' to='/notification'>View All</Link>
                </Card.Footer>
            </Card>
        </Dropdown.Menu>
    </Dropdown>
    </>
  )
}