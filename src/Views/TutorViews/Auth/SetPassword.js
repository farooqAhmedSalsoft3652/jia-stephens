import { React, useState, } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { images } from "../../../Assets/Index";
import MainButton from "../../../Components/Buttons/MainButton"
import {InputField} from "../../../Components/TextInputs/InputField"
import {CustomModal} from "../../../Components/Modal";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, FaEyeSlash, FaEye } from '@fortawesome/free-solid-svg-icons'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Lottie from "lottie-react";




const SetPassword = () => {
  
  // Pasword Update Modal
  const [show, setShow] = useState(false);
  const modalClose = () =>{
    setShow(false)
  };
  const modalShow = () => {
    setShow(true)
  } 

  const navigate = useNavigate();
  // Modal Pasword Update Action
  const passUpdate = () => {
    setShow(false)
    navigate('/')
  }

  return (
    <>
    <section className="login-wrap d-flex flex-column justify-content-center">
      <div className="container-fluid">
        <div className="login-card bg-img p-0">
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-12 col-sm-12 p-0 left d-none d-lg-block">
             <img src={images.loginBg} alt="" />
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12 d-flex flex-column justify-content-center">
              <div className="row justify-content-center">
                <div className="col-12 col-sm-7 col-md-7 col-lg-8 col-xl-8 col-xxl-6">
                  <form action="">
                    <div className="logo text-center"><img src={images.logo} alt="" /></div>
                    <h1 className="mb-2 mt-3 text-center">Set Password</h1>
                    <p className="text-center">Enter a new password.</p>
                    <div className="form-group mb-4 mt-3 mt-4">
                      <InputField
                        id={"email"}
                        labelText={"New Password"}
                        type={"password"}
                        placeholder={'Enter New Password'}
                        className={""}
                        required
                        />
                    </div>
                    <div className="form-group">
                      <InputField
                        id={"email"}
                        labelText={"Confirm Password"}
                        type={"password"}
                        placeholder={'Confirm Password'}
                        className={""}
                        required
                        />
                    </div>
                    <div className="form-group text-center mt-4 mt-lg-4 mb-4">
                      <MainButton
                        btnType="button"
                        btnClass="" 
                        btnText="Update"
                        onClick={modalShow}
                      /> 
                    </div>
                    <div className="form-group text-center bck-btn">
                      <Link className="primiry-link" to="/">Go Back to Login</Link>
                    </div> 
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CustomModal
        show={show}
        onHide={modalClose}  
        onSuccessAction={passUpdate}

        title="Password Updated"
        text='Your password has been reset. Please login to continue.'
        success
    />


    </>
  );
};

export default SetPassword;
