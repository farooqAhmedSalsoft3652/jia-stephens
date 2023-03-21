import {React, useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faPlusCircle, faTrash } from "@fortawesome/free-solid-svg-icons";
import TutorLayout from '../../../Layouts/TutorLayout/Layout';
import { InputField, DropDown } from "../../../Components/TextInputs/InputField";
import './styles.css'
import { Col, Row } from "react-bootstrap";
import MainButton from "../../../Components/Buttons/MainButton";

    export const courseCat = [
        {value:"Year", label: "Course Category"},   
        {value:"art", label: "Art"},   
        {value:"design", label: "Design"},   
    ]
    export const selectTutor = [
        {value:"Year", label: "Select a tutor"},   
        {value:"art", label: "Tutor 1"},   
        {value:"design", label: "Tutor 2"},   
    ]

    const AddNotice = () => { 

    const navigate = useNavigate()

   return (
    <>
    <TutorLayout>
        <section className="course-page">
            <div className="page-title mb-0">
                <Row>
                    <Col xs={12} className="mb-3 d-md-flex align-md-items-center">
                        <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Add New Event Announcement</h2>
                    </Col>
                </Row>
            </div>
            <Row>
                <Col xs={12} md={8} lg={7} xxl={5}>
                    <form action="">
                        <div className="row">
                            <Col xs="12" className="mb-3">
                                <InputField
                                    id={"Title"}
                                    labelText={"Title"}
                                    type={"text"}
                                    placeholder={"Enter Title"}
                                    required
                                />
                            </Col>
                            <Col xs="12">
                                <InputField
                                    id={"details"}
                                    labelText={"Details"}
                                    type={"textarea"}
                                    placeholder={"Enter Title"}
                                    rows="6"
                                    required
                                />
                            </Col>
                            <Col xs="12" className="mt-3">
                                <MainButton
                                type="button"
                                btnText="Post"
                                />
                            </Col>
                        </div>
                    </form>
                </Col>
            </Row>
        </section>
    </TutorLayout>
    </>
  );
};

export default AddNotice;
