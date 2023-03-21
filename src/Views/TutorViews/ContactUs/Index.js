import {React, useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faPlusCircle, faTrash } from "@fortawesome/free-solid-svg-icons";
import TutorLayout from '../../../Layouts/TutorLayout/Layout';
import { InputField, DropDown } from "../../../Components/TextInputs/InputField";
import './styles.css'
import { Col, Row } from "react-bootstrap";
import MainButton from "../../../Components/Buttons/MainButton";
import { CustomModal } from "../../../Components/Modal";


    const ContactUs = () => { 

    const navigate = useNavigate()
    const [contactModal, setcontactModal] = useState(false);


    const showModal = () => {
        setcontactModal(true)
    }
    const hideModal = () => {
        setcontactModal(false)
    }


   return (
    <>
    <TutorLayout>
        <section className="course-page">
            <div className="page-title mb-0">
                <Row>
                    <Col xs={12} className="mb-3 d-md-flex align-md-items-center">
                        <h2 className="">Contact Us</h2>
                    </Col>
                </Row>
            </div>
            <Row>
                <Col xs={12} md={8} lg={7} xxl={5}>
                    <form action="">
                        <Row>
                            <Col xs={12} className="mb-3">
                            <h5>Please let us know how we can improve your experience</h5>
                            </Col>
                        </Row>
                        <Row>
                            <Col xs="12" lg={6} className="mb-3">
                                <InputField
                                    id={"Name"}
                                    labelText={"Name"}
                                    type={"text"}
                                    placeholder={"Enter Full Name"}
                                    required
                                />
                            </Col>
                            <Col xs="12" lg={6} className="mb-3">
                                <InputField
                                    id={"email"}
                                    labelText={"Email"}
                                    type={"email"}
                                    placeholder={"Enter Email Address"}
                                    required
                                />
                            </Col>
                        </Row>
                        <Row>
                            <Col xs="12" className="mb-3">
                                <InputField
                                    id={"subject"}
                                    labelText={"Subject"}
                                    type={"text"}
                                    placeholder={"Enter Subject"}
                                    rows="6"
                                    required
                                />
                            </Col>
                            <Col xs="12" className="mb-3">
                                <InputField
                                    id={"message"}
                                    labelText={"Message"}
                                    type={"textarea"}
                                    placeholder={"Enter Title"}
                                    rows="6"
                                    required
                                />
                            </Col>
                            <Col xs="12" className="mt-3">
                                <MainButton
                                type="button"
                                btnText="Submit"
                                onClick={showModal}
                                />
                            </Col>
                        </Row>
                    </form>
                </Col>
            </Row>
        </section>
        <CustomModal
        show={contactModal}
        onHide={hideModal}  

        title="Message Sent"
        text='Message has been sent'
        success
    />
    </TutorLayout>
    </>
  );
};

export default ContactUs;
