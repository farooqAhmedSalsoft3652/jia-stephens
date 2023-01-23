import { React, useState, } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { images } from "../../Assets/Index";
import MainButton from "../../Components/Buttons/MainButton"
import {InputField} from "../../Components/TextInputs/InputField"
import CustomModal from "../../Components/Modal";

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

/* {
  const [passwordShown, setPasswordShown] = useState(false);
  const [passwordShown2, setPasswordShown2] = useState(0);
  const togglePassword = () => {
    setPasswordShown(!passwordShown);
  };
  const togglePassword2 = () => {
    setPasswordShown2(!passwordShown2);
  };
  const navigate = useNavigate();
  function handleClick() {
    navigate("/");
  }
} */

  return (
    <>
    <section className="auth-wrap d-flex flex-column justify-content-center">
      <div className="container-fluid">
        <div className="login-card bg-img p-0">
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-12 col-sm-12 p-0 left">
             <img src={images.loginBg} alt="" />
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12 d-flex flex-column justify-content-center">
              <div className="row justify-content-center">
                <div className="col-lg-12 col-md-10 col-sm-12 col-12">
                  <form action="./forgot-password-2.php">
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

    {/*Password Update Modal  */}
    <CustomModal
      show={show}
      onHide={modalClose}>
        <Modal.Header>
            <Modal.Title id="contained-modal-title-vcenter"></Modal.Title>
            <button type="button" className="btn close" onClick={modalClose}>
              <FontAwesomeIcon icon={faXmark}></FontAwesomeIcon> 
            </button>
          </Modal.Header>
          <Modal.Body className='px-5'>
            <Lottie className="mx-auto lottie-animation" animationData={images.checkMark} loop={true} />
            <h3 className="modal-title text-center mb-2 fw-medium position-relative">Password Updated</h3>
            <h6 className="modal-title text-center mb-0 position-relative">Your password has been reset. Please login to continue.</h6>
        </Modal.Body>
        <Modal.Footer className='border-0 pt-4 pb-4 text-center d-flex justify-content-center flex-column flex-sm-row align-items-stretch'>
            <Button variant="primary" onClick={passUpdate}>Ok</Button>
        </Modal.Footer>
    </CustomModal>


                    {/* <Input
                      id='password'
                      inputCss="primary-inputs"
                      inputType={passwordShown ? 'text' : 'password'}
                      inputPlaceholder=" ******** "
                    />
                    <button className="position-absolute show-password" type="button" onClick={togglePassword}>
                      {passwordShown ? <FaEye /> : <FaEyeSlash />}
                    </button>
                    <Input
                      id='cpassword'
                      inputCss="primary-inputs"
                      inputType={passwordShown2 ? 'text' : 'password'}
                      inputPlaceholder=" ******** "
                    />
                    <button className="position-absolute show-password" type="button" onClick={togglePassword2}>
                      {passwordShown2 ? <FaEye /> : <FaEyeSlash />}
                    </button>
                  <button className="main-btn" onClick={handleClick} >CONTINUE</button> */}
    </>
  );
};

export default SetPassword;
