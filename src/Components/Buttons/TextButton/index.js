import React from "react";
import "./styles.css";


const TextButton = (props) => {
  return (
    <Link cla onClick={props?.onClick} className={props?.className}>
      {props?.text}
    </Link>
  );
};
export default TextButton;
