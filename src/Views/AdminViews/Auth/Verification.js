import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { images } from "../../../Assets/Index";
import MainButton from "../../../Components/Buttons/MainButton"
import {InputField} from "../../../Components/TextInputs/InputField"

const Verification = () => {
  const navigate = useNavigate();
  function handleClick() {
    navigate("/set-password");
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
                      <h1 className="mb-2 mt-3 text-center">Reset Password</h1>
                      <p className="text-center">An email has been sent to you with a verification code. Please enter it here.</p>
                      <div className="form-group mt-4 mb-2">
                      <InputField
                        id={"email"}
                        labelText={"Verification Code"}
                        type={"text"}
                        placeholder={'Enter verification code'}
                        className={""}
                        required
                        />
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

export default Verification;
