import {React, useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { InputField } from "../../../Components/TextInputs/InputField";
import Layout from '../../../Layouts/AdminLayout/Layout'
import './index.css'
import {CustomModal} from "../../../Components/Modal";


const AddTutor = () => { 
    const navigate = useNavigate()
  
    // Modal Initialized
  const [tutorAddModal, setTutorAddModal] = useState(false);

// Modal Show Action
  const showModal = (e) => {
    e.preventDefault()
    setTutorAddModal (true)
  }
  
  // Modal Close Action
  const hideModal = () => {
    setTutorAddModal (false)
  }

//Modal On Success Action
  const onSuccessAction = (e) => {
    e.preventDefault()
    setTutorAddModal(false)
  }

   return (
    <>
    <Layout>
        <section className="tutor-page">
            <div className="page-title mb-0">
                <div className="row">
                    <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center">
                        <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Add New Tutors</h2>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-12">
                    <form action="">
                        <div className="row">
                            <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 mb-4">
                                <InputField
                                    id={"name"}
                                    labelText={"Name"}
                                    type={"text"}
                                    placeholder={"Enter Name"}
                                    required
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 mb-4">
                                <InputField
                                    id={"emial"}
                                    labelText={"Email"}
                                    type={"email"}
                                    placeholder={"Enter Email"}
                                    required
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 mb-4">
                                <InputField
                                    id={"password"}
                                    labelText={"Password"}
                                    type={"password"}
                                    placeholder={"Enter password"}
                                    required
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 mb-4">
                                <InputField
                                    id={"cPassword"}
                                    labelText={"Confirm Password"}
                                    type={"password"}
                                    placeholder={"Confirm Password"}
                                    required
                                />
                            </div>
                        </div>
                        <div className="row detail-row">
                            <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 mt-3 d-flex">
                                <Link to="/profile" onClick={showModal} className="btn btn-primary text-capitalize me-3 width-150">Add</Link>                            
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </section>
        <CustomModal
        show={tutorAddModal}
        onHide={hideModal}
        
        onSuccessAction={onSuccessAction}

        title="Added"
        text='Tutor Details Added Successfully'

        success={true}
        />
    </Layout>
    </>
  );
};

export default AddTutor;
