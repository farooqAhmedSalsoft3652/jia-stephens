import React from "react";
import "./styles.css";

const MainButton = (props) => {
  return (
    <button
      // {...props}
      className={`btn ${props.btnClass ? props.btnClass : 'btn-primary' }`}
      onClick={props.onClick}
      type={props.btnType}
      >
        {props?.btnText}
     </button>
  );
};
export default MainButton;