import React from "react";
import "./styles.css";
import "bootstrap/dist/css/bootstrap.min.css";

const TextButton = (props) => {
  return (
    <a onClick={props?.onClick} className={props?.className}>
      <u>{props?.text}</u>
    </a>
  );
};
export default TextButton;
