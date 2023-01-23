import React from "react";
import "./styles.css";

const MainButton = (props) => {
  return (
    <button
      {...props}
      className={`btn ${props.btnClass ? props.btnClass : 'btn-primary' }`}
      btn-action={props.btnAction}
      type={props.btnType}
      // onClick={props?.onClick}
      >
        {props?.btnText}
     </button>
  );
};
export default MainButton;
