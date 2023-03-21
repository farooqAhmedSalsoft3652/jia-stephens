import React, {useState} from 'react'
import Pagination from 'react-bootstrap/Pagination';
import  notifications  from '../../../Data/NotiData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell } from '@fortawesome/free-regular-svg-icons'
import TutorLayout from '../../../Layouts/TutorLayout/Layout'

import './styles.css'

const Notification = () => {

  const [notiData,  setNotiData] = useState(notifications)

  let active = 1;
    let items = [];
    for (let number = 1; number <= 5; number++) {
      items.push(
        <Pagination.Item key={number} active={number === active}>
          {number}
        </Pagination.Item>,
      );
    }

  return (
    <TutorLayout>
      <section className='notifications-page'>
        <div className="row">
          <div className="col-12">
            <div className="page-title mb-3">
                <div className="row">
                    <div className="col-12 col-md-9">
                        <h2 className="">Notification</h2>
                    </div>
                    <div className="col-md-3 d-flex justify-content-end">
                    <div className="select-wrapper d-block d-sm-inline-block mt-1 mt-sm-0">
                      <select name="" id="" className="form-control">
                        <option value="">Year</option>
                        <option value="">2021</option>
                        <option value="">2011</option>
                        <option value="">2010</option></select></div>
                    </div>
                </div>
            </div>  
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            {
          notiData?.map((item) => {
            return(
              <>
              <div className="card card-notifications px-3 px-md-4 py-3 py-md-4 rounded-20">
                <div className="media d-flex">
                    <i className="flex-shrink-0">
                        <FontAwesomeIcon icon={faBell} />
                    </i>
                    <div className="media-body align-self-center flex-grow-1">
                        <h6 className='fw-regular'>{item.title}</h6>
                        <p>{item.content}</p>
                          {item.date || item.time ? 
                          <div className="meta mt-2">
                              <div className="post-time">
                                {item.date && (
                                  <time className="time-meta" dateTime=""><span>Date:</span> {item.date}</time>  
                                  )
                                }
                                {item.time && (
                                  <time className="time-meta" dateTime=""><span>Time:</span> {item.time}</time>
                                )}
                                  
                              </div>
                          </div>
                          : ''
                          }
                        {/* {
                        notiread == "true" ?
                            <div className="markas mt-2">
                                <span className="marked read">Read</span>
                            </div>
                        : ""
                        }     */}
                    </div>
                </div>
              </div>
              </>
            )
          })
          }
          </div>
        </div>
        <div className="row mt-3">
            <div className="col-sm-12 col-xl-5 align-self-center text-center text-xl-start mb-2 mb-xl-0">
                <div className="dataTables_info pl-2 fw-medium">Showing 05 Out Of 50 Entries</div>
            </div>
            <div className="col-sm-12 col-xl-7 d-flex justify-content-center justify-content-xl-end">
                <div className="dataTables_paginate">
                    <Pagination>
                      <Pagination.Prev />
                        {items}
                      <Pagination.Next />
                    </Pagination>                  
                </div>
            </div>
        </div>

      </section>
    </TutorLayout>
  )
}
export default Notification