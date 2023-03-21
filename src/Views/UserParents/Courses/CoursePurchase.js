import { faAngleLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { images } from '../../../Assets/Index'
import MainButton from '../../../Components/Buttons/MainButton'
import { CustomModal } from '../../../Components/Modal'
import { CustomDropDown, InputField } from '../../../Components/TextInputs/InputField'
import Layout from '../../../Layouts/UserLayout/Layout'
import './styles.css'


const CoursePurchase = () => {
    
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
                                                <Col xs={12} className="mb-2 text-left">
                                                    <h2 className='text-left'><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Pay for Course</h2>
                                                </Col>
                                                <Col xs={12} className="mb-4">
                                                    <div className="pay-course-info p-4 text-center">
                                                        <h3 className='text-white fw-medium'>Arts & Crafts</h3>
                                                        <h4 className='text-white fw-regular'>Teacher: Henry Marthon</h4>
                                                        <h3 className='text-yellow fw-medium'>$123.00</h3>
                                                        <p className='text-white mb-0'>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt </p>
                                                    </div>
                                                </Col>
                                                <Col xs={12} className="mb-4 paycard-selctor d-flex justify-content-center">
                                                <div class="form-check d-flex align-items-center me-3">
                                                    <input class="form-check-input" type="radio" name="payment-card" id="visa-card" />
                                                    <label class="form-check-label" for="visa-card">
                                                        <img src={images.visaCard} alt="" class="me-2" />
                                                    </label>
                                                </div>
                                                <div class="form-check d-flex align-items-center me-3">
                                                    <input class="form-check-input" type="radio" name="payment-card" id="master-card" />
                                                    <label class="form-check-label" for="master-card">
                                                        <img src={images.masterCard} alt="" class="me-2" />
                                                    </label>
                                                </div>
                                                <div class="form-check d-flex align-items-center">
                                                    <input class="form-check-input" type="radio" name="payment-card" id="discover-card" />
                                                    <label class="form-check-label" for="discover-card">
                                                        <img src={images.discoverCard} alt="" class="me-2" />
                                                    </label>
                                                </div>
                                                </Col>
                                                <Col xs={12} md={6} className="mb-4">
                                                 <CustomDropDown
                                                    labelText="Select Child">
                                                    <option>Select Child</option>
                                                    <option>Child A </option>
                                                    <option>Child B</option>
                                                    <option>Child C</option>
                                                    </CustomDropDown>
                                                </Col>
                                                <Col xs={12} md={6} className="mb-4">
                                                    <InputField
                                                    id={"cardholderName"}
                                                    labelText={"Cardholder Name"}
                                                    type={"text"}
                                                    placeholder={'Enter cardholder name'}
                                                    required
                                                    />
                                                </Col>
                                                <Col xs={12} className="mb-4">
                                                    <InputField
                                                    id={"creditCardNo*"}
                                                    labelText={"Credit/Debit Card No"}
                                                    type={"text"}
                                                    placeholder={'Enter your card number'}
                                                    required
                                                    />
                                                </Col>
                                                <Col xs={12} md={6} className="mb-4">
                                                <InputField
                                                    id={"Expiry Date"}
                                                    labelText={"Expiry Date"}
                                                    type={"date"}
                                                    placeholder={'Expiry Date'}
                                                    required
                                                    />
                                                </Col>
                                                <Col xs={12} md={6} className="mb-4">
                                                <InputField
                                                    id={"cvv"}
                                                    labelText={"CVV"}
                                                    type={"date"}
                                                    placeholder={'CVV'}
                                                    required
                                                    />
                                                </Col>
                                                <Col xs={12} className="text-center mt-3">
                                                    <MainButton
                                                    btnType="button"
                                                    btnText="Proceed"
                                                    onClick={modalShow}
                                                    />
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
                show={pasUpdateModal}
                onHide={modalhide}  
                // onSuccessAction={passUpdate}

                title="Enrollment"
                text='Your enrollment has been sent. It will become available once it has been assigned by the admin'
                // btnTextSuccess="Continue"
                success
            />
        </Layout>
    </>
  )
}

export default CoursePurchase