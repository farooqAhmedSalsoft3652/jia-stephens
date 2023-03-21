import { React, useState, } from "react";
import { Link, useNavigate } from "react-router-dom";
import { images } from "../../../Assets/Index";
import MainButton from "../../../Components/Buttons/MainButton"
import {InputField} from "../../../Components/TextInputs/InputField"
import './styles.css'

// import { Scrollbars } from 'react-custom-scrollbars-2';

const Login = (props) => {
  const navigate = useNavigate();

  const LoginSuccess = () => {
    navigate('/dashboard')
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
                        <InputField
                          id={"password"}
                          labelText={"Password"}
                          type={"password"}
                          placeholder={'Enter Password'}
                          className={""}
                          required
                          />
                    </div>
                    <div className="form-group mt-2">
                      <div className="d-flex justify-content-end">
                        <div className="forgot-pass">
                        <Link to="/forgot-password">Forgot Password?</Link>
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
export default Login;