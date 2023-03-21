import { faFilter } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import { Button, Offcanvas } from "react-bootstrap";
import { Link } from "react-router-dom";
import MainButton from "../Buttons/MainButton";
import { CustomDropDown, InputField } from "../TextInputs/InputField";

import Pagination from 'react-bootstrap/Pagination';
import './styles.css'

function CustomTables(props) {

    const [canvasShow, setCanvasShow] = useState(false);
    const handleCanvasClose = () => setCanvasShow(false);
    const handleCanvasShow = () => setCanvasShow(true);

    let active = 2;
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
    <div className="dataTables-wrapper">
    <div className="user-listing-top mb-0 mb-md-1">
        <div className="row align-items-end d-flex">
            <div className="col-12 align-items-center d-md-flex justify-content-end order-xl-2 d-flex">

              <Button onClick={handleCanvasShow} variant="" className="mt-0 filter-btn">
                <FontAwesomeIcon icon={faFilter} />
              </Button>

              <Offcanvas placement="end" show={canvasShow} onHide={handleCanvasClose}>
                <Offcanvas.Header closeButton>
                  <Offcanvas.Title>Filters</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                {
                    props.showEntries && (
                      <div class="mt-2">
                        <CustomDropDown
                          labelText="Show"
                          >
                            <option>10</option>
                            <option>25</option>
                            <option>50</option>
                            <option>100</option>
                        </CustomDropDown>
                        {/* <span class="fw-regular ps-1 mt-1 d-inline-block entry-text">Entries</span> */}
                    </div>
                    )
                  }

                  {
                    props.selectStatus && (
                      <div className="mt-2">
                        <CustomDropDown
                          labelText="Select Status">
                            <option>Select Status</option>
                            <option>Active</option>
                            <option>Inactive</option>
                        </CustomDropDown>
                      </div>
                    )
                  }

                  {
                    props.dateFilter && (
                      <>
                        <div className="mt-2">
                          <InputField
                          id={"from"}
                          labelText={"From"}
                          type={"date"}
                          placeholder={'Enter Password'}
                          className={""}
                          required
                          />
                        </div>
                        
                        <div className="mt-2">
                          <InputField
                          id={"to"}
                          labelText={"To"}
                          type={"date"}
                          placeholder={'Enter Password'}
                          className={""}
                          required
                          />
                        </div>
                      </>
                      

                    )
                  }
                    
                    {/* {props.children} */}
                  <div className="text-center">
                  <MainButton
                        btnType="button"
                        btnClass="btn-primary mt-3"
                        btnText="Apply"
                      /> 
                  </div>
                </Offcanvas.Body>
              </Offcanvas>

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
              {props.tableTitles.map((tableTitle) => (
                <th>{tableTitle}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {props.children}
          </tbody>
        </table>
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
    </div>
    </>
  );
}

export default CustomTables;
