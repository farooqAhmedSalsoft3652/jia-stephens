import React from "react";
import { Link } from "react-router-dom";
import { faEllipsisV, faEye, faCheck,faBan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dropdown } from "react-bootstrap";

import { InputField } from "../../Components/TextInputs/InputField";
import './index.css'

const Students = (props) => { 
  return (
    <>
    <div className="page-title mb-0">
        <div className="row">
            <div className="col-12 col-sm-12 mb-3">
                <h2 className="">Students</h2>
            </div>
        </div>
    </div>

    <div className="user-listing-top">
        <div className="row align-items-end d-flex mb-3">
            <div className="col-12 align-items-center mb-2 mb-lg-0 d-md-flex justify-content-end order-xl-2">
                <div className="dataTables_filter d-flex">
                    <div className="search-wrap flex-grow-1">
                        <InputField
                        type={"search"}
                        placeholder={"Search"}
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div className="main-tabble table-responsive mx-n2">
        <table className="table table-borderless dataTable px-2">
            <thead>
                <tr>
                    <th className="sorting">ID</th>
                    <th className="sorting">Parent Name</th>
                    <th className="sorting">Email</th>
                    <th className="sorting">Registered On</th>
                    <th className="sorting">Phone #</th>
                    <th className="sorting">Status</th>
                    <th className="sorting">Action</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>1</td>
                    <td>Mark Carson</td>
                    <td>test@testing.com</td>
                    <td>mm/dd/yyyy</td>
                    <td>1234567890</td>
                    <td><span className="status-tag active-tag">Active</span></td>
                    <td>
                        <Dropdown>
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                                <FontAwesomeIcon icon={faEllipsisV} />
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item to="#/"><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                                <Dropdown.Item to="#/"><FontAwesomeIcon icon={faBan} />Mark as Inactive</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </td>
                </tr>
                <tr>
                    <td>2</td>
                    <td>Mark Carson</td>
                    <td>test@testing.com</td>
                    <td>mm/dd/yyyy</td>
                    <td>1234567890</td>
                    <td><span className="status-tag inactive-tag">Inactive</span></td>
                    <td>
                        <Dropdown>
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                                <FontAwesomeIcon icon={faEllipsisV} />
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item to="#/"><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                                <Dropdown.Item to="#/"><FontAwesomeIcon icon={faCheck} />Mark as Active</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </td>
                </tr>
                <tr>
                    <td>3</td>
                    <td>Mark Carson</td>
                    <td>test@testing.com</td>
                    <td>mm/dd/yyyy</td>
                    <td>1234567890</td>
                    <td><span className="status-tag active-tag">Active</span></td>
                    <td>
                        <Dropdown>
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                                <FontAwesomeIcon icon={faEllipsisV} />
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item href="#/"><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                                <Dropdown.Item href="#/"><FontAwesomeIcon icon={faBan} />Mark as Inactive</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </td>
                </tr>
                <tr>
                    <td>4</td>
                    <td>Mark Carson</td>
                    <td>test@testing.com</td>
                    <td>mm/dd/yyyy</td>
                    <td>1234567890</td>
                    <td><span className="status-tag inactive-tag">Inactive</span></td>
                    <td>
                        <Dropdown>
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                                <FontAwesomeIcon icon={faEllipsisV} />
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item to="#/"><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                                <Dropdown.Item to="#/"><FontAwesomeIcon icon={faCheck} />Mark as Active</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </td>
                </tr>
                <tr>
                    <td>5</td>
                    <td>Mark Carson</td>
                    <td>test@testing.com</td>
                    <td>mm/dd/yyyy</td>
                    <td>1234567890</td>
                    <td><span className="status-tag active-tag">Active</span></td>
                    <td>
                        <Dropdown>
                            <Dropdown.Toggle variant="" id="dropdown-basic">
                                <FontAwesomeIcon icon={faEllipsisV} />
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item to="#/"><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                                <Dropdown.Item to="#/"><FontAwesomeIcon icon={faBan} />Mark as Inctive</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
    <div className="row mt-3">
        <div className="col-sm-12 col-xl-5 align-self-center text-center text-xl-start">
            <div className="dataTables_info pl-2 fw-medium">Showing 05 Out Of 50 Entries</div>
        </div>
        <div className="col-sm-12 col-xl-7 d-flex justify-content-center justify-content-xl-end">
            <div className="dataTables_paginate">
                <ul className="pagination">
                    <li className="paginate_button page-item previous"><a href="#" className="page-link">Previous</a></li>
                    <li className="paginate_button page-item active"><a href="#" className="page-link">1</a></li>
                    <li className="paginate_button page-item"><a href="#" className="page-link">2</a></li>
                    <li className="paginate_button page-item"><a href="#" className="page-link">3</a></li>
                    <li className="paginate_button page-item"><a href="#" className="page-link">4</a></li>
                    <li className="paginate_button page-item"><a href="#" className="page-link">5</a></li>
                    <li className="paginate_button page-item next" i=""><a href="#" className="page-link">Next</a></li>
                </ul>
            </div>
        </div>
    </div>
    </>
  );
};

export default Students;
