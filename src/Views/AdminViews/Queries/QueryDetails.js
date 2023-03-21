import {React, useState, useEffect} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { queriesData } from "./Data/data";
import './index.css'
import { useNavigate, useParams } from "react-router-dom";
import Layout from '../../../Layouts/AdminLayout/Layout'


const QueryDetails = () => { 
  const navigate = useNavigate()
  const {userId} = useParams() 


  // const [queryData, setQueryData] = useState({});
  
    // useEffect(() => {
    //   setData(queriesData);
    // });
   

  return (
    <>
    <Layout>
      <div className="page-title mb-0">
          <div className="row">
              <div className="col-12 col-sm-12 mb-3">
                  <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />View Feedbacks</h2>
              </div>
          </div>
      </div>
      
      {queriesData.map(item => (
        item.id === userId && (
        <div className="detail-block mt-3" key={item.id}>
          <div className="row">
            <div className="col-12 col-lg-3 col-xxl-2 mb-1 mb-md-2 mb-xl-3">
              <h3 className="mb-0">Name:</h3>
            </div>
            <div className="col-12 col-lg-6 col-xl-8 col-xxl-6 mb-3">
              <p>{item.name}</p>
            </div>
          </div>
          <div className="row">
            <div className="col-12 col-lg-3 col-xxl-2 mb-1 mb-md-2 mb-xl-3">
                <h3 className="mb-0">Email</h3>
            </div>
            <div className="col-12 col-lg-6 col-xl-8 col-xxl-6 mb-3">
              <p>{item.email}</p>
            </div>
          </div>
          <div className="row">
            <div className="col-12 col-lg-3 col-xxl-2 mb-1 mb-md-2 mb-xl-3">
                <h3 className="mb-0">User Type</h3>
            </div>
            <div className="col-12 col-lg-6 col-xl-5 col-xxl-4 mb-3">
              <p>{item.userType}</p>
            </div>
          </div>
          <div className="row">
            <div className="col-12 col-lg-3 col-xxl-2 mb-md-2 mb-xl-3">
                <h3 className="mb-0">Subject</h3>
            </div>
            <div className="col-12 col-lg-6 col-xl-5 col-xxl-4 mb-3">
              <p>{item.subject}</p>
            </div>
          </div>
          <div className="row">
            <div className="col-12 col-lg-3 col-xxl-2 mb-md-2 mb-xl-3">
              <h3 className="mb-0">Date:</h3>
            </div>
            <div className="col-12 col-lg-6 col-xl-5 col-xxl-4 mb-3">
              <p>{item.date}</p>
            </div>
          </div>
          <div className="row">
            <div className="col-12 col-lg-3 col-xxl-2 mb-md-2 mb-xl-3">
              <h3 className="mb-0">Message:</h3>
            </div>
            <div className="col-12 col-lg-6 col-xl-5 col-xxl-4 mb-3">
              <p>{item.message}</p>
            </div>
          </div>
        </div>
        )
      ))}
    </Layout> 
    </>
  );
};

export default QueryDetails;
