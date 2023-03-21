import {React, useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faPlusCircle, faTrash } from "@fortawesome/free-solid-svg-icons";
import TutorLayout from '../../../Layouts/TutorLayout/Layout';
import { InputField, DropDown } from "../../../Components/TextInputs/InputField";
import { Col, Row } from "react-bootstrap";
import MainButton from "../../../Components/Buttons/MainButton";
import { images } from "../../../Assets/Index";
import { CustomModal } from "../../../Components/Modal";

    export const mealType = [
        {value:"Select Meal Type", label: "SelectMealType"},   
        {value:"lunch", label: "Lunch"},   
        {value:"dinner", label: "Dinner"},   
    ]
    export const courseName = [
        {value:"SelectCourse", label: "Select Course"},   
        {value:"courseA", label: "Course A"},   
        {value:"courseV", label: "Course B"},   
    ]

    const EditMealPlan = () => { 

        const [mealUpdate, setMealUpdate] = useState(false);
    // Modal Show Action
    const showUpdateModal = (e) => {
        e.preventDefault()
        setMealUpdate (true)
      }

      // Modal Close Action
      const hideModal = () => {
        setMealUpdate (false)
      }


    const navigate = useNavigate()

   return (
    <>
    <TutorLayout>
        <section className="course-page">
            <div className="page-title mb-0">
                <Row>
                    <Col xs={12} className="mb-3 d-md-flex align-md-items-center">
                        <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Edit Meal Plan</h2>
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
                            <Col xs="12" className="mb-3">
                                <DropDown
                                    id="courseSubCategory"
                                    labelText={"Meal Type"}
                                    selOpts={mealType}
                                    required
                                />
                            </Col>
                            <Col xs="12" className="mb-3">
                                <InputField
                                    id={"mealTime"}
                                    labelText={"Meal Time"}
                                    type={"time"}
                                    placeholder={""}
                                    rows="6"
                                    required
                                />
                            </Col>
                            <Col xs="12" className="mb-3">
                                <InputField
                                    id={"description"}
                                    labelText={"Description"}
                                    type={"textarea"}
                                    placeholder={"Enter Description Here"}
                                    rows="5"
                                    required
                                />
                            </Col>
                            <Col xs="12" className="mb-3">
                                <DropDown
                                    id="courseSubCategory"
                                    labelText={"Course Name"}
                                    selOpts={courseName}
                                    required
                                />
                            </Col>
                            <Col xs="12" className="mb-3">
                                 <label for="" className="me-2 d-block mb-2">Image:</label>
                                <img src={images.mealImage} alt="" />
                            </Col>
                            <Col xs="12" className="mb-3">
                                <InputField
                                    id={"mealDate"}
                                    labelText={"Meal Date"}
                                    type={"date"}
                                    placeholder={""}
                                    rows="6"
                                    required
                                />
                            </Col>
                            
                            <Col xs="12" className="mt-3">
                                <MainButton
                                type="button"
                                btnText="Update"
                                onClick={showUpdateModal}
                                />
                            </Col>
                        </div>
                    </form>
                </Col>
            </Row>
        </section>
        {/* Meal Update Modal  */}
        <CustomModal
            show={mealUpdate}
            onHide={hideModal}

            title="Meal Updated"
            text='Meal updated successfully'
            success
            />
    </TutorLayout>
    </>
  );
};

export default EditMealPlan;
