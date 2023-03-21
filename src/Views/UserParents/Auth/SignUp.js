import React, {useState} from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { Form, Link, useNavigate } from 'react-router-dom'
import { images } from '../../../Assets/Index'
import MainButton from '../../../Components/Buttons/MainButton'
import PageTitle from '../../../Components/PageTitle'
import { CustomDropDown, DropDown, InputField } from '../../../Components/TextInputs/InputField'
import Layout from '../../../Layouts/UserLayout/Layout'
import Image from "react-bootstrap/Image";

import './styles.css'
import { CustomModal } from '../../../Components/Modal'
const Signup = () => {
    
    const navigate = useNavigate();
    const signUpSuccess = () => {
        navigate('/home')
      }

    // SignUp  Modal
  const [signUpModal, setpassignUpModal] = useState(false);
  
  const modalShow = (e) => {
    e.preventDefault()
    setpassignUpModal(true)
  } 
  const modalhide = (e) =>{
    e.preventDefault()
    setpassignUpModal(false)
  };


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
                                                <h2 className='text-center mb-3'>Create Account</h2>
                                                <p className='text-gray'>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy</p>
                                            </Col>
                                            <Col xs={12} className="mb-4">
                                                <InputField
                                                    id={"parentName"}
                                                    labelText={"Parent's Name"}
                                                    type={"text"}
                                                    placeholder={"Enter parent's name"}
                                                    required
                                                />
                                            </Col>
                                            <Col xs={12} className="mb-4">
                                                <InputField
                                                    id={"emailAddress"}
                                                    labelText={"Email Address"}
                                                    type={"email"}
                                                    placeholder={"Enter your email address"}
                                                    required
                                                />
                                            </Col>
                                            <Col xs={12} className="mb-4">
                                                <InputField
                                                    id={"phoneNumber"}
                                                    labelText={"Phone Number"}
                                                    type={"text"}
                                                    placeholder={"Enter your phone number"}
                                                    required
                                                />
                                            </Col>
                                            <Col xs={12} className="mb-4">
                                                <InputField
                                                    id={"studentName*"}
                                                    labelText={"Student's Name"}
                                                    type={"text"}
                                                    placeholder={"Enter student's name"}
                                                    required
                                                />
                                            </Col>
                                            <Col xs={12} md={6} className="mb-3">
                                                <InputField
                                                    id={"DOB"}
                                                    labelText={"DOB"}
                                                    type={"date"}
                                                    placeholder={'Enter Password'}
                                                    required
                                                />
                                            </Col>
                                            <Col xs={12} md={6} className="mb-3">
                                                <CustomDropDown
                                                labelText="test">
                                                    <option>Select gender</option>
                                                    <option>Male</option>
                                                    <option>Female</option>
                                                    <option>Other</option>
                                                </CustomDropDown>
                                            </Col>
                                            <Col xs={12} md={6} className="mb-3">
                                                <InputField
                                                    id={"password"}
                                                    labelText={"Password"}
                                                    type={"password"}
                                                    placeholder={'Enter password'}
                                                    required
                                                />
                                            </Col>
                                            <Col xs={12} md={6} className="mb-3">
                                                <InputField
                                                    id={"password"}
                                                    labelText={"Password"}
                                                    type={"password"}
                                                    placeholder={'Enter password'}
                                                    required
                                                />
                                            </Col>
                                            <Col xs={12} className="mb-4">
                                                <CustomDropDown
                                                labelText="Country">
                                                    <option>Select Country</option>
                                                    <option>Use</option>
                                                    <option>Canada</option>
                                                </CustomDropDown>
                                            </Col>
                                            <Col xs={12} className="mb-4">
                                                <CustomDropDown
                                                labelText="State">
                                                    <option>Select State</option>
                                                    <option>California</option>
                                                    <option>Texas</option>
                                                </CustomDropDown>
                                            </Col>
                                            <Col xs={12} md={6} className="mb-4">
                                                <InputField
                                                    id={"city"}
                                                    labelText={"City"}
                                                    type={"text"}
                                                    placeholder={'Enter city'}
                                                    required
                                                />
                                            </Col>
                                            <Col xs={12} md={6} className="mb-4">
                                                <InputField
                                                    id={"postalZipCode"}
                                                    labelText={"Postal/Zip Code"}
                                                    type={"text"}
                                                    placeholder={'Enter postal/zip code'}
                                                    required
                                                />
                                            </Col>

                                            <Col xs={12} className="text-center mt-4">
                                                <MainButton
                                                btnType="button"
                                                btnText="Create Account"
                                                onClick={modalShow} />
                                            </Col>
                                            <Col xs={12} className="text-center text-gray signup-inline mt-4 fw-medium">
                                                Already have an account? <Link to="/user-login" className='text-decoration-underline'>Login</Link>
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
        <CustomModal
            show={signUpModal}
            onHide={modalhide}  
            onSuccessAction={signUpSuccess}
            title="Successfully Signed up"
            text='Successfully Signed up'
            success
        />
    </Layout>
    </>
  )
}

export default Signup