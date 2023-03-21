import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { images } from '../../../Assets/Index'
import MainButton from '../../../Components/Buttons/MainButton'
import PageTitle from '../../../Components/PageTitle'
import { InputField } from '../../../Components/TextInputs/InputField'
import Layout from '../../../Layouts/UserLayout/Layout'
import Image from "react-bootstrap/Image";

import './styles.css'
const UserLogin = () => {

    const navigate = useNavigate();
    const LoginSuccess = () => {
        navigate('/home')
      }

  return (
    <>
    <Layout>    
        <section className="section login-page position-relative bg-white">
            <Container>
                <Row>
                    <Col xs={12} lg={6} className="mx-auto">
                        <Card className='user-login-card border-0 p-4 p-xl-5'>
                            <Row>
                                <Col xs={12}>
                                    <form>
                                        <Row>
                                            <Col xs={12} className="mb-3 text-center px-5">
                                                <h2 className='text-center mb-3'>Login</h2>
                                                <p className='text-gray'>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy</p>
                                            </Col>
                                            <Col xs={12} className="mb-4">
                                            <InputField
                                                id={"email"}
                                                labelText={"Email"}
                                                type={"text"}
                                                placeholder={'Enter Email address'}
                                                className={""}
                                                required
                                                />
                                            </Col>
                                            <Col xs={12} className="mb-3">
                                            <InputField
                                                id={"password"}
                                                labelText={"password"}
                                                type={"password"}
                                                placeholder={'Enter Password'}
                                                className={""}
                                                required
                                                />
                                            </Col>
                                            <Col xs={12} className="mb-4">
                                                <div className="d-flex justify-content-between">
                                                    <div className="remember-pass">
                                                    <label className="login-check">Remember Me
                                                        <input type="checkbox" />
                                                        <span className="checkmark"></span>
                                                    </label>
                                                    </div>
                                                    <div className="forgot-pass fw-medium">
                                                    <Link to="/user-forgot-password">Forgot Password?</Link>
                                                    </div>
                                                </div>
                                            </Col>
                                            <Col xs={12} className="text-center">
                                                <MainButton
                                                btnType="button"
                                                btnText="Login"
                                                onClick={LoginSuccess} />
                                            </Col>
                                            <Col xs={12} className="text-center text-gray signup-inline mt-4 fw-medium">
                                                Don't have an account? <Link to="/signup" className='text-decoration-underline'>Sign Up</Link>
                                            </Col>
                                        </Row>
                                    </form>
                                </Col>
                            </Row>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </section>
    </Layout>
    </>
  )
}

export default UserLogin