import { React, useState, } from "react";
import { Link, useNavigate } from "react-router-dom";
import { images } from "../../Assets/Index";
import MainButton from "../../Components/Buttons/MainButton"
import {InputField} from "../../Components/TextInputs/InputField"
import CustomModal from "../../Components/Modal";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons'

import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Lottie from "lottie-react";


import './styles.css'

const Login = () => {
  const navigate = useNavigate();
  const [step, setStep] =  useState(1)
 

  const LoginSuccess = () => {
    // setloginModal(false)
    navigate('/dashboard')
  }

// Pasword Update Modal
  const [show, setShow] = useState(false);
  const handleClose = () =>{
    setShow(false)
  };
  const handleShow = () => {
    setShow(true)
  } 

// Modal Pasword Update Action
const passUpdate = () => {
  setShow(false)
  navigate('/')
  setStep(1);
}

const handleClick = () => {
  switch (step) {
    case 1: {
      setStep(step + 1);
      break;
    }
    case 2: {
      setStep(step + 1);
      break;
    }
    case 3: {
      setStep(step + 1);
      break;
    }
    case 4: {
      setStep(1);
      break;
    }
    
  }
};
  
function renderSteps(){
  switch (step) {
    case 1:{
      return(
        <>
          <h1 className="mb-2 mt-3 text-center">Login</h1>
          <p className="text-center">Please enter your credentials to continue</p>
          <div className="form-group mb-4 mt-3 mt-4">
            <InputField
              id={"email"}
              labelText={"Email"}
              type={"text"}
              placeholder={'Enter Email address'}
              className={""}
              required
              />
          </div>
          <div className="form-group">
            <div className="position-relative">
              <InputField
                id={"passsword"}
                labelText={"Password"}
                type={"text"}
                placeholder={'Enter Password'}
                className={""}
                required
                />
            </div>
            <button className="btn view-btn show-btn-1 position-absolute" onClick="event.preventDefault()">
                <i className="fa fa-eye-slash" aria-hidden="true"></i>
            </button>
          </div>
          <div className="form-group mt-2">
            <div className="d-flex justify-content-end">
              {/* <div className="remember-pass">
                <label className="login-check">Remember Me
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                </label>
              </div> */}
              <div className="forgot-pass">
              <Link to="/forgot-password">Forgot Password?</Link>
                {/* <a onClick={handleClick}>Forgot Password?</a> */}
              </div>
            </div>
          </div>
          <div className="form-group text-center mt-4 mb-0">
            <MainButton
              btnType="button"
              btnClass=""
              btnText="Login"
              onClick={LoginSuccess}
            /> 
          </div>
        </>
      );
    }
    case 2:{
      return(
        <>
          <h1 className="mb-2 mt-3 text-center">Forgot Password</h1>
          <p className="text-center">Enter your email address to receive a verification code</p>
          <div className="form-group mt-4">
            <label for="" className="ps-3 mb-2">Email Address<span className="text-danger">*</span></label>
            <input type="email" className="form-control" placeholder="Email Address" />
          </div>
          <div className="form-group text-center mt-2 mt-lg-4 mb-4">
          <MainButton
            btnType="button"
            btnClass="" 
            btnText="Continue"
            onClick={handleClick}
          /> 
          </div>
          <div className="form-group text-center bck-btn">
            <a href="login.php">Go Back to Login</a>
          </div>
        </>
      )
    }
    case 3:{
      return(
        <>
          <h1 className="mb-2 mt-3 text-center">Reset Password</h1>
          <p className="text-center">An email has been sent to you with a verification code. Please enter it here.</p>
          <div className="form-group mt-4 mb-2">
            <label for="" className="ps-3 mb-2">Verification Code<span className="text-danger">*</span></label>
            <input type="email" className="form-control" placeholder="Enter verification code" />
          </div>
          <div className="form-group">
            <div className="d-flex justify-content-between px-3">
              <div className="forgot-pass">Resending In 00:50</div>
              <div className="forgot-pass">
                <a href="javascript:void(0);">Resend Code</a>
              </div>
            </div>
          </div>
          <div className="form-group text-center mt-2 mt-lg-4 mb-4">
          <MainButton
            btnType="button"
            btnClass="" 
            btnText="Continue"
            onClick={handleClick}
          /> 
          </div>
          <div className="form-group text-center bck-btn">
            <a href="login.php">Go Back to Login</a>
          </div>
        </>
      )
    }
    case 4:{
      return(
        <>
          <h1 className="mb-2 mt-3 text-center">Set Password</h1>
          <p className="text-center">Enter a new password.</p>
          <div className="form-group mb-4 mt-3 mt-4">
            <label for="" className="ps-3 mb-2">New Password<span className="text-danger">*</span></label>
            <div className="position-relative">
              <input type="password" className="form-control show-input-2 has-icon password-icon" placeholder="Enter New Password" />
              <button className="btn view-btn show-btn-2 position-absolute" onclick="event.preventDefault()">
                <i className="fa fa-eye-slash" aria-hidden="true"></i>
              </button>
            </div>
          </div>
          <div className="form-group">
            <label for="" className="ps-3 mb-2">Confirm Password<span className="text-danger">*</span></label>
            <div className="position-relative">
              <input type="password" className="form-control show-input-3 has-icon password-icon" placeholder="Confirm Password" />
              <button className="btn view-btn show-btn-3 position-absolute" onclick="event.preventDefault()">
                <i className="fa fa-eye-slash" aria-hidden="true"></i>
              </button>
            </div>
          </div>
          <div className="form-group text-center mt-4 mt-lg-4 mb-4">
            <MainButton
              btnType="button"
              btnClass="" 
              btnText="Update"
              onClick={handleShow}
            /> 
          </div>
          <div className="form-group text-center bck-btn">
            <a href="login.php">Go Back to Login</a>
          </div>  
        </>
      )
    }
  }
}

  return (
    <>
    <section className="login-wrap d-flex flex-column justify-content-center">
      <div className="container-fluid">
        <div className="login-card bg-img p-0">
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-12 col-sm-12 p-0 left">
             <img src={images.loginBg} alt="" />
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12 d-flex flex-column justify-content-center">
              <div className="row justify-content-center">
                <div className="col-lg-7 col-md-10 col-sm-12 col-12">
                  <form action="./forgot-password-2.php">
                    <div className="logo text-center"><img src={images.logo} alt="" /></div>
                    {renderSteps()}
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
      onHide={handleClose}>
        <Modal.Header>
            <Modal.Title id="contained-modal-title-vcenter"></Modal.Title>
            <button type="button" className="btn close" onClick={handleClose}>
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
    </>
  );
};

export default Login;


// import { FaEyeSlash, FaEye, FaBars, FaEllipsisV, FaTimes } from "react-icons/fa";
// import axios from 'axios';
 
  // const [username, setUserName] = useState('');
  // const [passwordShown, setPasswordShown] = useState(false);

  // const [loginModal, setloginModal] = useState(false)
  // const [errorModal, setErrorModal] = useState(false)

  // const finalShowModal = () => {
  //   setloginModal(true);
  // }

  // const togglePassword = () => {
  //   setPasswordShown(!passwordShown);
  // };

  
  // const [apiPass, setApiPass] = useState('')

  // const [email, setEmail] = useState('')
  // const [apiEmail, setApiEmail] = useState('')

  // const [UserEmail, setUserEmail] = useState('')
  // // Functions to Get input values
  // const handleEmailValue = (emailValue) => {
  //   setEmail(emailValue)
  // };
  // const handlePassValue = (passValue) => {
  //   setPass(passValue)
  // };

  // const navigate = useNavigate();

  // useEffect(() => {
  //   callApi()
  // }, [])

  // function callApi() {
  //   fetch('https://jsonplaceholder.typicode.com/users/1')
  //     .then(response => response.json())
  //     .then(data => {
  //       setApiEmail(data.username);
  //       setApiPass(data.name);
  //       setUserName(data.name);
  //       setUserEmail(data.email);
  //       console.log("pass :: ", data.name);
  //       console.log("Username :: ", data.username);
  //     })
  // }

  // function handleClick(e) {
  //   e.preventDefault()
  //   if (apiEmail === email && apiPass === pass) {
  //     localStorage.setItem('token', apiEmail)
  //     localStorage.setItem('username', username)
  //     localStorage.setItem('email', UserEmail)
  //     finalShowModal()
  //   } else {
  //     setErrorModal(true)
  //   }
  // }


