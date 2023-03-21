import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { Form } from 'react-router-dom'
import { images } from '../../../Assets/Index'
import MainButton from '../../../Components/Buttons/MainButton'
import PageTitle from '../../../Components/PageTitle'
import { InputField } from '../../../Components/TextInputs/InputField'
import Layout from '../../../Layouts/UserLayout/Layout'
import Image from "react-bootstrap/Image";

import './styles.css'
const ContactUs = () => {
  return (
    <>
    <Layout>
    <PageTitle
        pageHeading="Contact Us"
        pageText="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since " />
    
        <section className="section contact-page position-relative bg-white">

            <Container>
                <Row>
                    <Col xs={12}>
                        <Card className='contact-card border-0 p-4 p-xl-5'>
                            <Row>
                                <Col xs={12} lg={6}>
                                        <h4 className="mb-3 mb-xl-5">Please let us know how we can improve your experience </h4>
                                        <form>
                                            <Row>
                                                <Col xs={12} lg={6} className="mb-3">
                                                <InputField
                                                    id={"name"}
                                                    labelText={"Name"}
                                                    type={"text"}
                                                    placeholder={'Enter full name'}
                                                    required
                                                    />
                                                </Col>
                                                <Col xs={12} lg={6} className="mb-3">
                                                <InputField
                                                    id={"email"}
                                                    labelText={"Email"}
                                                    type={"email"}
                                                    placeholder={'Enter Email address'}
                                                    className={""}
                                                    required
                                                    />
                                                </Col>

                                                <Col xs={12} className="mb-3">
                                                <InputField
                                                    id={"subject"}
                                                    labelText={"Subject"}
                                                    type={"text"}
                                                    placeholder={'Enter Subject'}
                                                    className={""}
                                                    required
                                                    />
                                                </Col>
                                                <Col xs={12} className="mb-3">
                                                    <InputField
                                                    id={"message"}
                                                    labelText={"Message"}
                                                    type={"textarea"}
                                                    placeholder={'Enter Message'}
                                                    className={""}
                                                    rows="6"
                                                    required
                                                    />
                                                </Col>
                                                <Col xs={12}>
                                                    <MainButton
                                                    btnType="button"
                                                    btnText="Submit" />
                                                </Col>
                                            </Row>
                                        </form>
                                </Col>
                                <Col xs={12} md={6} className="d-none d-lg-flex justify-content-end">
                                <div class="img-wrapper position-relative">
                                    <img src={images.whoWeImg} className="img-fluid" alt="" />
                                </div>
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

export default ContactUs