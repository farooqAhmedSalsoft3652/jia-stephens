import {React, useState, useEffect} from "react";
import { Link, Navigate } from "react-router-dom";
import TutorLayout from '../../../Layouts/TutorLayout/Layout';
import CustomTables from "../../../Components/Table/CustomTables";

import { noticesData } from "./Data/data";

import { Pagination } from "react-bootstrap";
import './styles.css'

const NoticeBoard = (props) => { 

    const [noticeTableData, setCourseTableData] = useState([]);

    useEffect(() => {
        setCourseTableData(noticesData);
    }, []);
    
    const tableHeader = [
      "S.No.",
      "Title",
      "Posted On",
      "Action",
  ];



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
    <TutorLayout>
        <section className="course-page">
            <div className="page-title mb-0">
                <div className="row">
                    <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center">
                        <h2 className="">Notice Board</h2>
                        <Link to="/notice-board/add-notice" className="btn btn-primary ms-auto">Add New</Link>
                    </div>
                </div>
            </div>
            <CustomTables
                tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
            >
                {noticeTableData.map((item, index) => (
                <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.title}</td>
                    <td>{item.publishedOn}</td>
                    <td>
                    <Link to={`/notice-board/notice-detail/${item.id}`} className="text-decoration-underline">View</Link>
                    </td>
                </tr>
                ))}
            </CustomTables>
        </section>
    </TutorLayout>
    </>
  );
};

export default NoticeBoard;
