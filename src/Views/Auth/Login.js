import { React, useState, } from "react";
import { Link, useNavigate } from "react-router-dom";
import { images } from "../../Assets/Index";
import MainButton from "../../Components/Buttons/MainButton"
import {InputField} from "../../Components/TextInputs/InputField"
import './styles.css'

// import { Scrollbars } from 'react-custom-scrollbars-2';

const Login = () => {
  const navigate = useNavigate();

  const LoginSuccess = () => {
    navigate('/dashboard')
  }

  return (
    <>
     {/* <Scrollbars style={{ width: 500, height: 200 }}>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus aliquam facere deserunt vero rerum tenetur suscipit laudantium nulla quod consequuntur nostrum nobis voluptas, nihil placeat similique cum tempore molestias sed.</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus aliquam facere deserunt vero rerum tenetur suscipit laudantium nulla quod consequuntur nostrum nobis voluptas, nihil placeat similique cum tempore molestias sed.</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus aliquam facere deserunt vero rerum tenetur suscipit laudantium nulla quod consequuntur nostrum nobis voluptas, nihil placeat similique cum tempore molestias sed.</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus aliquam facere deserunt vero rerum tenetur suscipit laudantium nulla quod consequuntur nostrum nobis voluptas, nihil placeat similique cum tempore molestias sed.</p>
      </Scrollbars> */}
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
                          id={"passsword"}
                          labelText={"Password"}
                          type={"password"}
                          placeholder={'Enter Password'}
                          className={""}
                          required
                          />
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