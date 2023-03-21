import {React, useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faPlusCircle, faTrash } from "@fortawesome/free-solid-svg-icons";
import Layout from '../../../Layouts/AdminLayout/Layout'
import { InputField, DropDown } from "../../../Components/TextInputs/InputField";
import './index.css'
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

    const AddCourse = () => { 
    const navigate = useNavigate()

   return (
    <>
    <Layout>
        <section className="course-page">
            <div className="page-title mb-0">
                <div className="row">
                    <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center">
                        <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} />Add New Course</h2>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-12 col-xl-9">
                    <form action="">
                        <div className="row">
                            <div className="col-12 col-lg-6 mb-4">
                                <InputField
                                    id={"name"}
                                    labelText={"Course Banner Image"}
                                    type={"text"}
                                    placeholder={"jpg, jpeg (max size: 15 mb)"}
                                    required
                                />
                            </div>
                            <div className="col-12 col-lg-6 mb-4">
                                <InputField
                                    id={"courseTitle"}
                                    labelText={"Course Title"}
                                    type={"text"}
                                    placeholder={"Course ABC"}
                                    required
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-lg-6 mb-4">
                                <DropDown
                                    id="courseCategory*"
                                    labelText={"Course Category"}
                                    selOpts={courseCat}
                                    required
                                />
                            </div>
                            <div className="col-12 col-lg-6 mb-4">
                                <DropDown
                                    id="courseSubCategory*"
                                    labelText={"Course Sub - Category"}
                                    selOpts={courseCat}
                                    required
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-lg-6 mb-4">
                                <InputField
                                    id={"courseAmount"}
                                    labelText={"Course Amount"}
                                    type={"text"}
                                    placeholder={"$123.00"}
                                    required
                                />
                            </div>
                            <div className="col-12 col-lg-6 mb-4">
                                <DropDown
                                    id="courseSubCategory"
                                    labelText={"Assign a tutor"}
                                    selOpts={selectTutor}
                                    required
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 col-lg-6 mb-4">
                                <InputField
                                    id={"endtDate"}
                                    labelText={"End Date"}
                                    type={"date"}
                                    placeholder={"End Date"}
                                    required
                                />
                            </div>
                            <div className="col-12 col-lg-6 mb-4">
                                <InputField
                                    id={"endtDate"}
                                    labelText={"End Date"}
                                    type={"date"}
                                    placeholder={"End Date"}
                                    required
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12 mb-4">
                                <InputField
                                    id={"courseOverview"}
                                    labelText={"Course Overview"}
                                    type={"textarea"}
                                    
                                    placeholder={"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus"}
                                    rows="5"
                                    required
                                />
                            </div>
                        </div>
                        
                        <div className="row detail-row">
                            <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 mt-3 d-flex">
                                <h3 className="text-primary mb-3">Course Outline</h3>
                            </div>
                            <div className="col-12 mb-3">
                                <div className="row">
                                    <div className="col-12">
                                        <h4 className="text-yellow mb-3">Week # 01</h4>
                                    </div>
                                    <div className="col-12  d-xl-flex weeks-input-field">
                                        <div className="flex-grow-0 ">
                                            <div className="div flex-wrap d-flex">
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"Introduction"}
                                                        labelText={"Introduction"}
                                                        type={"text"}
                                                        placeholder={"Introduction"}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"date"}
                                                        labelText={"Date"}
                                                        type={"date"}
                                                        placeholder={"Introduction"}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"from"}
                                                        labelText={"From"}
                                                        type={"time"}
                                                        placeholder={""}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"to*"}
                                                        labelText={"To"}
                                                        type={"time"}
                                                        placeholder={""}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <div className="div flex-wrap d-flex">
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"brief"}
                                                        labelText={"Brief"}
                                                        type={"text"}
                                                        placeholder={"Enter Brief"}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"date"}
                                                        labelText={"Date"}
                                                        type={"date"}
                                                        placeholder={"date"}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"from"}
                                                        labelText={"From"}
                                                        type={"time"}
                                                        placeholder={""}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"to*"}
                                                        labelText={"To"}
                                                        type={"time"}
                                                        placeholder={""}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            

                                        </div>
                                        <div className="action-button mb-2 mb-xl-3 flex-shrink-0 align-self-end">
                                            <button className="btn add">
                                                <FontAwesomeIcon icon={faPlusCircle} />
                                            </button>
                                            <button className="btn delete">
                                                <FontAwesomeIcon icon={faTrash} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="col-4">
                                        
                                    </div>
                                </div>
                            </div>
                            <div className="col-12">
                                <div className="row">
                                    <div className="col-12">
                                        <h4 className="text-yellow mb-3">Week # 02</h4>
                                    </div>
                                    <div className="col-12  d-xl-flex weeks-input-field">
                                        <div className="flex-grow-0 ">
                                            <div className="div flex-wrap d-flex">
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"Introduction"}
                                                        labelText={"Introduction"}
                                                        type={"text"}
                                                        placeholder={"Introduction"}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"date"}
                                                        labelText={"Date"}
                                                        type={"date"}
                                                        placeholder={"Introduction"}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"from"}
                                                        labelText={"From"}
                                                        type={"time"}
                                                        placeholder={""}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"to*"}
                                                        labelText={"To"}
                                                        type={"time"}
                                                        placeholder={""}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <div className="div flex-wrap d-flex">
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"brief"}
                                                        labelText={"Brief"}
                                                        type={"text"}
                                                        placeholder={"Enter Brief"}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"date"}
                                                        labelText={"Date"}
                                                        type={"date"}
                                                        placeholder={"date"}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"from"}
                                                        labelText={"From"}
                                                        type={"time"}
                                                        placeholder={""}
                                                        required
                                                    />
                                                </div>
                                                <div className="me-0 mb-2 mb-xl-3 me-md-2 me-xl-4 input-column">
                                                    <InputField
                                                        id={"to*"}
                                                        labelText={"To"}
                                                        type={"time"}
                                                        placeholder={""}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            

                                        </div>
                                        <div className="action-button mb-2 mb-xl-3 flex-shrink-0 align-self-end">
                                            <button className="btn add">
                                                <FontAwesomeIcon icon={faPlusCircle} />
                                            </button>
                                            <button className="btn delete">
                                                <FontAwesomeIcon icon={faTrash} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="col-4">
                                        
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 text-start">
                                <Link to="#/" className="link-item"><FontAwesomeIcon icon={faPlusCircle} /> Add New Section</Link>
                            </div>
                            <div className="col-12 text-start mt-4">
                                <MainButton
                                type="button"
                                btnText="Post"
                                />
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    </Layout>
    </>
  );
};

export default AddCourse;
