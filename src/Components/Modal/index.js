import React from 'react';
import Modal from 'react-bootstrap/Modal';
import './styles.css'
const CustomModal = (props) => {
  return (
    <Modal
      {...props}
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
        {props.children}
    </Modal>
  )
}

export default CustomModal;