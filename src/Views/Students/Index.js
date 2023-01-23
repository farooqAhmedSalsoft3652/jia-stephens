import React from "react";
import { Link } from "react-router-dom";
import { faEllipsisV } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dropdown } from "react-bootstrap";
import CustomTables from "./CustomTables";
import './index.css'

const Students = (props) => {
  const userTitles = [
    "S.No",
    "First Name",
    "Last Name",
    "Email",
    "Registration Date",
    "Status",
    "Action",
  ];
  const userItems = [
    {
      id: 1,
      firstName: "Mark",
      lastName: "Carson",
      email: "abc@example.com",
      date: "mm/dd/yyyy",
      status: "Active",
      action: true,
    },
    {
      id: 2,
      firstName: "John",
      lastName: "Doe",
      email: "abc@example.com",
      date: "mm/dd/yyyy",
      status: "Inactive",
      action: true,
    },
  ];
  const dropData = [
    {
        to: "/",
        label: "View",
    },
    {
      to: "/",
      label: "Active",
    },
  ];
  const dataDropdown = <td>
    <Dropdown>
        <Dropdown.Toggle
        className="transparent-btn after-none"
        id="dropdown-basic"
        >
        <FontAwesomeIcon icon={faEllipsisV} />
        </Dropdown.Toggle>
        <Dropdown.Menu>
        {dropData.map((items) => (
            <Dropdown.Item to={items.to}>
                {items.label}
            </Dropdown.Item>
        ))}
        </Dropdown.Menu>
    </Dropdown>
  </td>

  return (
    <>
      <section className="profile-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className="">Students</h2>
            </div>
          </div>
        </div>
        <div className="user-listing-top">
          <div className="row align-items-end d-flex mb-3">
            <div className="col-12 col-xl-5 col-xxl-4 align-items-center mb-2 mb-lg-0 d-md-flex justify-content-end order-xl-2">
              <div className="dataTables_filter d-flex">
                <label
                  for=""
                  className="d-none d-md-inline-block me-2 me-lg-3 my-0 align-self-center flex-shrink-0 fw-medium"
                >
                  Search
                </label>
                <div className="search-wrap flex-grow-1">
                  <input
                    type="search"
                    className="form-control"
                    placeholder="Search"
                  />
                </div>
              </div>
            </div>
            <div className="col-12 col-xl-7 col-xxl-8 mt-md-0 sort-datepicker d-block d-lg-flex align-items-end mb-3 mb-xl-0 order-xl-1">
              <label className="me-2 mb-0 pb-1 mb-lg-2 d-block flex-shrink-0">
                Sort By
              </label>
              <div className="d-sm-flex d-block flex-grow-1">
                <div className="input-wrap me-0 me-sm-2 mb-2 mb-sm-0">
                  <label for="" className="fw-regular">
                    From
                  </label>
                  <input
                    type="date"
                    placeholder="From"
                    className="form-control"
                  />
                </div>
                <div className="input-wrap">
                  <label for="" className="fw-regular">
                    To
                  </label>
                  <input
                    type="date"
                    placeholder="To"
                    className="form-control"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12 col-xl-5 col-xxl-4 mt-2 mt-md-0 order-xl-2">
              <div className="dataTables_filter d-md-flex justify-content-end">
                <label
                  for=""
                  className="d-block d-inline-md-block me-2 me-lg-3 my-0 align-self-center flex-shrink-0 fw-medium"
                >
                  Select:
                </label>
                <div className="select-wrapper d-block d-inline-md-block flex-grow-1 flex-xl-grow-0">
                  <select className="form-control d-inline-block">
                    <option value="10" selected="">
                      Status
                    </option>
                    <option value="25">Activate</option>
                    <option value="25">Deactivate</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="col-12 col-xl-7 col-xxl-8 mt-3 mt-xl-0 align-self-xl-end order-xl-1">
              <div className="dataTables_length order_select d-block d-md-flex align-items-center">
                <label className="d-inline-md-block d-block me-4">Show</label>
                <div className="d-block d-md-flex">
                  <div className="select-wrapper select-sorting d-block d-inline-md-block w-auto">
                    <select className="form-control d-inline-block">
                      <option value="10">10</option>
                      <option value="25">25</option>
                      <option value="50">50</option>
                      <option value="100">100</option>
                    </select>
                  </div>
                </div>
                <span className="fw-medium ps-2 entry-text">Entries</span>
              </div>
            </div>
          </div>
        </div>

        <CustomTables
          tableTitles={userTitles}
          dataDropdown={dataDropdown}
          tableItems={userItems}
        />
      </section>
    </>
  );
};

export default Students;
