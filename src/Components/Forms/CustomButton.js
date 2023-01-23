import React from 'react'

export const CustomButton = (props) => {
  
  // const handleChange = (e) => {
  //   props.onChangeValue(e.target.value)
  // }

  

  console.log(props)
  return (
    // {`${expanded ? '' : 'body-expanded '}app-content content`}
    <button
     {...props}
     className={`btn ${props.btnClass ? props.btnClass : 'btn-primary' }`}
     btn-action={props.btnAction}
     
     onClick={props?.onClick}
     >
      {props?.btnText}
     </button>
  )
}

{/* <button
      {...props}
      className={`main-btn ${props?.className}`}
      onClick={props?.onClick}
    >
      {props?.text}
    </button> */}

