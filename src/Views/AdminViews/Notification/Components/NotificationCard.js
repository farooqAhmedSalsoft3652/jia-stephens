import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell } from '@fortawesome/free-regular-svg-icons'

export const NotificationCard = ({notiData, notiread}) => {
    // console.log(notiData)
    // console.log("Noti Data",props.notiread)
  return (
    <>
    {
        notiData.map((curElem) => {
            return(
                <>
                    <div className="card card-notifications px-3 px-md-4 py-3 py-md-4 rounded-20">
                        <div className="media d-flex">
                            <i className="flex-shrink-0">
                                <FontAwesomeIcon icon={faBell} />
                            </i>
                            <div className="media-body align-self-center flex-grow-1">
                                <h6 className='fw-regular'>{curElem.title}</h6>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin tis gravida dolor sit amet is to accumsan et viverra justo commodo. Proin sodales pulvinar tempor.</p>
                                <div className="meta mt-2">
                                    <div className="post-time">
                                        <time className="time-meta" dateTime=""><span>Date:</span> Dec 19, 2020</time>
                                        <time className="time-meta" dateTime="2015-06-11T18:29:20+08:00"><span>Time:</span> 10:30 AM</time>
                                    </div>
                                </div>
                                {
                                notiread == "true" ?
                                    <div className="markas mt-2">
                                        <span className="marked read">Read</span>
                                    </div>
                                : ""
                                }    
                            </div>
                        </div>
                    </div>
                </>
            )  
        })
    }
    </>
    
  )
}
