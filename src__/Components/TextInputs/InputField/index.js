import "./styles.css";
import React from "react";

const InputField = ({ id, type, className, placeholder, disabled, value, labelText, required }) => {
  return (

    <>

      {labelText && (
        <label className="ps-3 mb-2" for={id}>
          {labelText}
          {required && <span className="text-danger">*</span>}
        </label>
      )}
        <input
          id={id}
          type={type}
          className={`form-control ${className ? className : ''}` }
          placeholder={placeholder}
          value={value}
          required={required}
          disabled={disabled}
        />
    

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

export default InputField;







