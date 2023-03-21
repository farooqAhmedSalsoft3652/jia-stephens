import {React, useState, useEffect} from "react";
import {Link, useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import Layout from '../../../Layouts/AdminLayout/Layout'
import { StudentsMealPlans } from "./Data/data";
import { images } from "../../../Assets/Index";
import './index.css'

const StudentMealDetails = () => {
  
  const navigate = useNavigate()
  
  const {userId} = useParams()

  const [StudentsMealPlan, setNoticesData] = useState({})

  useEffect(() => {
    StudentsMealPlans.forEach(item => {
      if (item.id === userId){
        setNoticesData(item)
      }
    });
  })

  // console.log("Students Data", noticeData);
  
return (
    <>
    <Layout>
      <section className="notice-detail-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Meal Plan</h2>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="detail-block media d-block mt-0">
            <div className="media-body flex-grow-1 ps-0">
              <div className="row">
                <div className="col-lg-10 col-xxl-12">
                  <div className="row mb-4">
                    <div className="col-12 lablename  d-flex mb-2"> 
                      <label for="" className="me-2">Title:</label>
                      <p>{StudentsMealPlan.mealName}</p>
                    </div>
                    <div className="col-12 lablename  d-flex mb-2"> 
                      <label for="" className="me-2">Meal Type:</label>
                      <p>{StudentsMealPlan.mealType}</p>
                    </div>
                    <div className="col-12 lablename  d-flex mb-2"> 
                      <label for="" className="me-2">Meal Time:</label>
                      <p>{StudentsMealPlan.mealTime}</p>
                    </div>
                    <div className="col-12 lablename  d-flex mb-2"> 
                      <label for="" className="me-2">Course:</label>
                      <p>{StudentsMealPlan.course}</p>
                    </div>
                    <div className="col-12 lablename  d-flex mb-2"> 
                      <label for="" className="me-2">Meal Date:</label>
                      <p>{StudentsMealPlan.mealDate}</p>
                    </div>
                    <div className="col-12 lablename  d-flex mb-2"> 
                      <label for="" className="me-2">Description:</label>
                      <p>{StudentsMealPlan.description}</p>
                    </div>
                    <div className="col-12 lablename"> 
                      <label for="" className="me-2 d-block mb-2">Image:</label>
                      <img src={images.mealImage} alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
    </>
  );
};

export default StudentMealDetails;