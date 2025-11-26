import {React, useState} from "react";
import Form from 'react-bootstrap/Form';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import "./styles.css";

// export const InputField = (props) => {

//   const [passwordShow, SetShowEye] = useState(true)
//   function passwordToggle(e){
//     SetShowEye(!passwordShow)
//   }

//   const {id, type, className, placeholder, value, labelText, labelClass, disabled, readonly, required, rows} = props;

//   return (
//   <>
//       {labelText && (
//         <label className={`${labelClass ? labelClass : ' ps-3 mb-2'}`} htmlFor={id}>
//           {labelText}
//           {required && <span className="text-danger">*</span>}
//         </label>
//       )}

//       {
//       type == "password" ? (
//         <div className="position-relative">
//           <input
//             id={id}
//             type={passwordShow ? 'password' : 'text'}
//             className={`form-control ${className ? className : ''}` }
//             placeholder={placeholder}
//             required={required}
//             disabled={disabled}
//           />
//           <button type="button" className="btn view-btn show-btn-1 position-absolute" onClick={passwordToggle}>
//             <FontAwesomeIcon icon={ passwordShow ? faEyeSlash : faEye } />
//           </button>
//         </div>
//       ) : type=="textarea" ? (
//           <textarea
//             id={id}
//             className={`form-control ${className ? className : ''}` }
//             placeholder={placeholder}
//             rows={rows}
//           ></textarea>
//       )
//       : (
//         <input
//           id={id}
//           type={type}
//           className={`form-control ${className ? className : ''}` }
//           placeholder={placeholder}
//           required={required}
//           disabled={disabled}
//           readOnly={readonly}
//         />
//       )
//       }
//   </>
//   );
// };


export const InputField = ({
  id,
  type,
  value,
  className,
  placeholder,
  labelText,
  labelClass = 'ps-3 mb-2',
  disabled,
  readonly,
  required,
  rows,
  name,
  onChange
  
}) => {
  const [passwordShow, setPasswordShow] = useState(true);

  const handlePasswordToggle = () => {
    setPasswordShow(!passwordShow);
  };

  const inputProps = {
    id,
    type: type === 'password' ? (passwordShow ? 'password' : 'text') : type,
    className: `form-control ${className || ''}`,
    placeholder,
    required,
    disabled,
    readOnly: readonly,
    value,
    rows: rows,
    name,
    onChange: onChange
  };

  const label = labelText && (
    <label className={labelClass} htmlFor={id}>
      {labelText}
      {required && <span className="text-danger">*</span>}
    </label>
  );

  const input = type === 'textarea' ? (
    <textarea {...inputProps} />
  ) : (
    <input {...inputProps} />
  );

  const passwordButton = type === 'password' && (
    <button
      type="button"
      className="btn view-btn show-btn-1 position-absolute"
      onClick={handlePasswordToggle}
    >
      <FontAwesomeIcon icon={passwordShow ? faEyeSlash : faEye} />
    </button>
  );

  return (
    <>
      {label}
      <div className={type === 'password' ? 'passField-wrap' : 'inputField-wrap' }>
        {input}
        {passwordButton}
      </div>
    </>
  );
};

/*** Select DropDown  With Object Fields ****/

export const DropDown = ({
  selOpts,
  id,
  labelText,
  labelClass = "ps-3 mb-2", // set default value for labelClass
  required = false, // set default value for required
  onChange,
  value,
  name
}) => {

  const renderLabel = () => {
    if (!labelText) return null; // return null if labelText is falsy

    return (
      <label className={`${labelClass} `} htmlFor={id}>
        {labelText}
        {required && <span className="text-danger">*</span>}
      </label>
    );
  };

  return (
    <>
    
     {renderLabel()}
     
    <div className="select-wrapper d-block mt-1 mt-sm-0">
      <Form.Select
        aria-label="Default select example"
        value={value}
        onChange={onChange}
        name={name}
      >
        {selOpts.map((selOpt) => (
          <option id={id} value={selOpt.value}>
            {selOpt.label}
          </option>
          ))}
      </Form.Select>
    </div>
    </>
  )
}

/*** Select DropDown ****/
export const CustomDropDown = ({id, labelText, labelClass, required, children}) => {
  return (
    <>

    {labelText && (
        <label className={`${labelClass? labelClass : ' ps-3 mb-2'}`} htmlFor={id}>
          {labelText}
          {required && <span className="text-danger">*</span>}
        </label>
    )}

    <div className="select-wrapper d-block">
      <Form.Select aria-label="Default select example" className=""> 
        {children}
      </Form.Select>
    </div>
    </>
  )
}
