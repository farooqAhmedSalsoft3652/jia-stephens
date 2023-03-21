import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { InputField } from '../../../../Components/TextInputs/InputField'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faAngleLeft } from '@fortawesome/free-solid-svg-icons'
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar'

const LmsChangePassword = () => {

    const navigate = useNavigate();
  return (
    <>
    <LayoutSidebar>
        <section className="profile-page">
            <div className="page-title">
                <div className="row">
                    <div className="col-12 col-sm-12 mb-4">
                        <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Change Password</h2>
                    </div>
                </div>
            </div>
            
            <div className="row">
                <div className="col-12">
                    <form action="">
                        <div className="row">
                            <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 mb-4">
                                <InputField
                                    id={"fullname"}
                                    labelText={"Current Password"}
                                    type={"password"}
                                    placeholder={"Enter current password"}
                                    required
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 mb-4">
                                <InputField
                                    id={"fullname"}
                                    labelText={"New Password"}
                                    type={"password"}
                                    placeholder={"Enter new password"}
                                    required
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 mb-4">
                                <InputField
                                    id={"fullname"}
                                    labelText={"Confirm Password"}
                                    type={"password"}
                                    placeholder={"Confirm your password"}
                                    required
                                />
                            </div>
                        </div>
                        <div className="row detail-row">
                            <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 mt-3 d-flex">
                                <Link to="/lms/profile" className="btn btn-primary text-capitalize px-5 me-3">Update</Link>
                                <Link to="/lms/profile" className="btn btn-secondary text-capitalize px-5 me-3">Cancel</Link>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    </LayoutSidebar>
    </>
    
  )
}

export default LmsChangePassword
