import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { images } from "../../../Assets/Index";
import MainButton from "../../../Components/Buttons/MainButton"
import {InputField} from "../../../Components/TextInputs/InputField"

const ForgetPassword = (props) => {
  const navigate = useNavigate();
  function handleClick() {
    navigate("/verification");
  }
  return (
    <>
    <section className="auth-wrap login-wrap d-flex flex-column justify-content-center">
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
                    <h1 className="mb-2 mt-3 text-center">Forgot Password</h1>
                      <p className="text-center">Enter your email address to receive a verification code</p>
                      <div className="form-group mt-4">
                      <InputField
                        id={"email"}
                        labelText={"Email Address"}
                        type={"email"}
                        placeholder={'Email Address'}
                        className={""}
                        required
                        />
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
    </>
  );
};

export default ForgetPassword;
