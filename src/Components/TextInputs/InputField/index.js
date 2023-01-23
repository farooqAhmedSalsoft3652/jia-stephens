import React from "react";
import Form from 'react-bootstrap/Form';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faEye } from '@fortawesome/free-solid-svg-icons'
import "./styles.css";


export const InputField = (props) => {
  
  const {id, type, className, placeholder, value, labelText, disabled, readonly, required} = props;

  return (

    <>
      {labelText && (
        <label className="ps-3 mb-2" for={id}>
          {labelText}
          {required && <span className="text-danger">*</span>}
        </label>
      )}
      
      {/* className={`btn ${props.btnClass ? props.btnClass : 'btn-primary' }`} */}

{
 type == "password" ? (
  <div className="position-relative">
  <input
          id={id}
          type={type}
          className={`form-control ${className ? className : ''}` }
          placeholder={placeholder}
          // value={value}
          required={required}
          disabled={disabled}
        />

  <button class="btn view-btn show-btn-1 position-absolute" onclick="event.preventDefault()">
    <FontAwesomeIcon icon={faEye} />
    <i class="fa fa-eye-slash" aria-hidden="true"></i>
  </button>
  </div>
 ) : (
  <input
          id={id}
          type={type}
          className={`form-control ${className ? className : ''}` }
          placeholder={placeholder}
          // value={value}
          required={required}
          disabled={disabled}
          readonly={readonly}
        />
 )
 }
      

{/* {label ? (
  <textarea
    className="primary-inputs secInp"
    placeholder={placeholder}
    ></textarea>
    ) : (
      <input
      type={type || "text"}
      className="primary-inputs secInp"
      placeholder={placeholder}
     
      />
)} */}


    {/* <input
        id={props.id}
        type={props.inputType}
        className={props.inputCss}
        placeholder={props.inputPlaceholder}
        disabled={props.disable}
        value={props.InputValue}
      />  */}


      {/* <label className="d-block prime-label mb-3" for="name">
        {label}
        <span className="text-danger">{required && "*"}</span>
      </label>
      {rows ? (
        <textarea
          className="primary-inputs secInp"
          placeholder={placeholder}
          ></textarea>
          ) : (
           
            )} */}
            </>
  );
};

export const DropDown = ({selOpts}) => {
  return (
    <>
    <Form.Select aria-label="Default select example">
    {/* <option value={selOpts[0].value}>{selOpts[].label}</option> */}
    {
        selOpts.map((selOpt) => {
          return(
            <option value={selOpt.value}>{selOpt.label}</option>
            )
        })
      }
    </Form.Select>
    </>
  )
}


export const CustomDropDown = (props) => {
  return (
    <>
    <div className="select-wrapper">
      <Form.Select aria-label="Default select example" className=""> 
        {props.children}
      </Form.Select>
    </div>
    </>
  )
}



// export default {InputField, DropDown};







