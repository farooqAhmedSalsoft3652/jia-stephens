import { React, useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
// import Input from "../../Components/Input";
// import CustomModal from '../../Components/CustomModal';
// import InputContext from "../../Components/Input";
import { Row, Col } from "react-bootstrap";
// import { FaEyeSlash, FaEye, FaBars, FaEllipsisV, FaTimes } from "react-icons/fa";
// import axios from 'axios';

const Login = () => {
  
  // const [username, setUserName] = useState('');
  // const [passwordShown, setPasswordShown] = useState(false);

  // const [loginModal, setloginModal] = useState(false)
  // const [errorModal, setErrorModal] = useState(false)

  // const finalShowModal = () => {
  //   setloginModal(true);
  // }

  // const togglePassword = () => {
  //   setPasswordShown(!passwordShown);
  // };

  // const [pass, setPass] = useState('')
  // const [apiPass, setApiPass] = useState('')

  // const [email, setEmail] = useState('')
  // const [apiEmail, setApiEmail] = useState('')

  // const [UserEmail, setUserEmail] = useState('')
  // // Functions to Get input values
  // const handleEmailValue = (emailValue) => {
  //   setEmail(emailValue)
  // };
  // const handlePassValue = (passValue) => {
  //   setPass(passValue)
  // };

  // const navigate = useNavigate();

  // useEffect(() => {
  //   callApi()
  // }, [])

  // function callApi() {
  //   fetch('https://jsonplaceholder.typicode.com/users/1')
  //     .then(response => response.json())
  //     .then(data => {
  //       setApiEmail(data.username);
  //       setApiPass(data.name);
  //       setUserName(data.name);
  //       setUserEmail(data.email);
  //       console.log("pass :: ", data.name);
  //       console.log("Username :: ", data.username);
  //     })
  // }

  // function handleClick(e) {
  //   e.preventDefault()
  //   if (apiEmail === email && apiPass === pass) {
  //     localStorage.setItem('token', apiEmail)
  //     localStorage.setItem('username', username)
  //     localStorage.setItem('email', UserEmail)
  //     finalShowModal()
  //   } else {
  //     setErrorModal(true)
  //   }
  // }

  // const LoginSuccess = () => {
  //   setloginModal(false)
  //   navigate('/dashboard')
  // }

  const [steps, setSteps] =  useState(1)

  function handleClick() {
    switch(steps){
      case 1:{
        setSteps(steps + 1)
        break;
      }
      
      case 2:{
          setSteps(1);
          break;
          // alert("case 2")
        }
    }
    
  }
function renderSteps(){
  switch(steps){
    case 1:{
      return(
        <>
          <h1>Step1</h1>
        </>        
      )
    };
    
    case 2:
        {return(
          <>
            <h1>Step2</h1>
          </>        
        )
      }
  }
}
  


  return (
    <>
      <section className="authWrapper">
        <form action="#">

          <div className="registration-inp-box mt-5 mb-2">
            <label className="d-block" htmlFor="userName">USERNAME</label>
            <input type="text" />
          </div>
          <div className="registration-inp-box mb-2">
            <label className="d-block" htmlFor="password">PASSWORD</label>
            <div className="position-relative">
              <input type="text" />

              <button className="position-absolute show-password" type="button">
               click
              </button>
            </div>
          </div>
          <div className="text-right">
            {/* <Link className="primiry-link" to="/ForgotPassword"><u>FORGET PASSWORD?</u></Link> */}
          </div>
          <div className="text-center mt-3">
            <a onClick={handleClick} className="red-text mt-3 mb-3">Forgot Password?</a>
            <button className="main-btn" type="button" >LOGIN</button>
          </div>
        </form>
        {renderSteps()}
      </section>
    </>
  );
};

export default Login;
