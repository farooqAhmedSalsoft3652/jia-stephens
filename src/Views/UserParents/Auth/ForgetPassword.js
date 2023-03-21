import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { Form, Link, useNavigate } from 'react-router-dom'
import MainButton from '../../../Components/Buttons/MainButton'
import { InputField } from '../../../Components/TextInputs/InputField'
import Layout from '../../../Layouts/UserLayout/Layout'

import './styles.css'
const UserForgetPassword = () => {

    const navigate = useNavigate();
    function handleClick() {
        navigate("/user-verification");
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
                                                <h2 className='text-center mb-3'>Reset Password</h2>
                                                <p className='text-gray'>Enter an email address to receive a verification code.</p>
                                            </Col>
                                            <Col xs={12} className="mb-4">
                                            <InputField
                                                id={"email"}
                                                labelText={"Email Address"}
                                                type={"text"}
                                                placeholder={'Enter Email address'}
                                                className={""}
                                                required
                                                />
                                            </Col>
                                           
                                            <Col xs={12} className="text-center">
                                                <MainButton
                                                btnType="button"
                                                btnText="Continue"
                                                onClick={handleClick}
                                                 />
                                            </Col>
                                            <Col xs={12} className="text-center text-gray signup-inline mt-4 fw-medium">
                                                <Link onClick={() => navigate(-1)} className='text-decoration-underline'>Go Back</Link>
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

export default UserForgetPassword