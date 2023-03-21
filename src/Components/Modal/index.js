import React from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Lottie from "lottie-react";
import { images } from '../../Assets/Index'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';

import './styles.css'

export const CustomModal = ({
  show,
  onHide,
  backdrop = 'static',
  keyboard = false,
  centered = true,
  success = false,
  title,
  text,
  children,
  btnTextSuccess = 'Ok',
  onSuccessAction,
  onConfirm,
}) => {

  return (
<Modal
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      show={show}
      onHide={onHide}
      backdrop={backdrop === true ? true : backdrop}
      keyboard={keyboard}
      centered={centered}
    >

      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter"></Modal.Title>
        <button type="button" className="btn close" onClick={onHide}>
          <FontAwesomeIcon icon={faXmark}></FontAwesomeIcon> 
        </button>
      </Modal.Header>
      <Modal.Body className='px-5'>
        <Lottie
          className={`mx-auto lottie-animation ${success ? '' : 'question-icon'}`}
          animationData={success ? images.checkMark : images.questionMark}
          loop={true}
        />
        <h3 className="modal-title text-center mb-2 fw-medium position-relative">{title}</h3>
        <h6 className="modal-title text-center mb-0 position-relative">{text}</h6>
        {children}
      </Modal.Body>
      <Modal.Footer className='border-0 pt-4 pb-4 text-center d-flex justify-content-center flex-column flex-sm-row align-items-stretch'>
        {success ? (
          <Button variant="primary" onClick={onSuccessAction ? onSuccessAction : onHide} >
            {btnTextSuccess}
          </Button>
        ) : (
          <>
            <Button variant="secondary" onClick={onHide}>No</Button>
            <Button variant="outline-primary" onClick={onConfirm ? onConfirm : onHide}>Yes</Button>
          </>
        )}
      </Modal.Footer>
    </Modal>
  )
}


export const FormCustomModal = (props) => {

  return (
    <Modal
      {...props}
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      show={props.show}
      onHide={props.onHide}

      backdrop={props?.backdrop == true ? true : "static"  }
      keyboard={props?.keyboard == true ? true : false  }
      
      centered={props?.centered == false ? false : true  }
>

      <Modal.Header>
        <Modal.Title id="contained-modal-title-vcenter"></Modal.Title>
        <button type="button" className="btn close" onClick={props.onHide}>
          <FontAwesomeIcon icon={faXmark}></FontAwesomeIcon> 
        </button>
      </Modal.Header>
      <Modal.Body className='px-4 pb-4'>
        {props.children}        
      </Modal.Body>
    </Modal>
  )
}