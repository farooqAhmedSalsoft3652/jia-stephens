import React, { useState } from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import MainButton from '../../../Components/Buttons/MainButton'
import { InputField } from '../../../Components/TextInputs/InputField'
import Layout from '../../../Layouts/UserLayout/Layout'
import { CustomModal } from '../../../Components/Modal'
import './styles.css'

const UserSetPassword = () => {
  
    const navigate = useNavigate();
      
  // Pasword Update Modal
  const [pasUpdateModal, setpasUpdateModal] = useState(false);
  
  const modalShow = (e) => {
    e.preventDefault()
    setpasUpdateModal(true)
  } 
  const modalhide = (e) =>{
    e.preventDefault()
    setpasUpdateModal(false)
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
                                                <h2 className='text-center mb-3'>Set Password</h2>
                                                <p className='text-gray'>Enter a new password</p>
                                            </Col>
                                            <Col xs={12} className="mb-4">
                                                <InputField
                                                id={"password"}
                                                labelText={"New Password"}
                                                type={"password"}
                                                placeholder={'Enter New Password'}
                                                className={""}
                                                required
                                                />
                                            </Col>
                                            <Col xs={12} className="mb-4">
                                                <InputField
                                                id={"password"}
                                                labelText={"Confirm Password"}
                                                type={"password"}
                                                placeholder={'Confirm Password'}
                                                className={""}
                                                required
                                                />
                                            </Col>
                                            <Col xs={12} className="text-center">
                                                <MainButton
                                                btnType="button"
                                                btnText="Continue"
                                                onClick={modalShow}
                                                 />
                                            </Col>
                                            <Col xs={12} className="text-center text-gray signup-inline mt-4 fw-medium">
                                                <Link onClick={()=> navigate(-1)} className='text-decoration-underline'>Go Back</Link>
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
    <CustomModal
        show={pasUpdateModal}
        onHide={modalhide}  
        // onSuccessAction={passUpdate}

        title="Password Updated"
        text='Your password has been reset. Please login to continue.'
        btnTextSuccess="Continue"
        success
    />
    </>
  )
}

export default UserSetPassword