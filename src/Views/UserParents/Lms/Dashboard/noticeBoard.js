import React from "react";
import { Link} from "react-router-dom";
import { Pagination } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";

import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar'

import { noticesData } from "./Data/data";

import { images } from "../../../../Assets/Index";
import './styles.css'

const LmsNoticeBoard = (props) => { 
    
    const navigate = useNavigate()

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
    <>
    <LayoutSidebar>
        <section className='notice-page'>
            <div className="page-title mb-0">
                <div className="row">
                    <div className="col-12 col-sm-12 mb-3">
                        <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Notice Board</h2>
                    </div>
                </div>
            </div>
            {noticesData?.map((item) => {
                return(
                <>
                <Link to={`/lms/notice-board/notice-detail/${item.id}`}>
                <div className="card card-notice px-3 px-md-4 py-3 py-md-4 rounded-0 d-block d-lg-flex flex-row">
                    <div className="annoucement d-flex">
                        <img src={images.onlineEducation} className="me-3" alt="" />
                        <div className="align-self-center flex-shrink-0">
                            <h6 className="fw-medium mb-3 mb-lg-1">{item.title}</h6>
                            <div className="post-time">
                                {item.startDate && (
                                <time className="time-meta" dateTime=""><span>Date:</span> {item.startDate}</time>  
                                )
                                }
                                {item.endDate && (
                                <time className="time-meta" dateTime=""><span>Time:</span> {item.startDate}</time>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                </Link>
                </>
                )
            })}

        </section>    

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
    </LayoutSidebar>
    </>
  );
};

export default LmsNoticeBoard;
