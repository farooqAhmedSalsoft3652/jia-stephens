import React from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { images } from "../../../Assets/Index";
import TutorLayout from '../../../Layouts/TutorLayout/Layout';
// import { useNavigate } from 'react-router-dom';

const ErrorPage = () => {

    const navigate = useNavigate();

    const backBtn = () =>{
        navigate(-1)
    }

    // const modalClose = () =>{
    //     setShow(false)
    //   };


  return (
    <>
    <TutorLayout>
      <section id="error-404" className="error-404 not-found text-center">
        <h2 className="text-primary fw-regular mb-0">Error 404</h2>
        <img src={images.errorImg} alt="" className="mt-3" />
        <h2 className="text-primary mt-5 fw-regular">page not found</h2>
        <Button to="/" variant="primary"  onClick={backBtn}>Go Back</Button>
      </section>
    </TutorLayout>
    </>
  );
};
export default ErrorPage;
