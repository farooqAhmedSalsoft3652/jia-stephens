import {React, useState, } from 'react'
import { useNavigate } from 'react-router-dom'
import { images } from '../../Assets/Index'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faCamera, faAngleLeft, faXmark } from '@fortawesome/free-solid-svg-icons'
// import { faCamera } from '@fortawesome/free-solid-svg-icons'
import CustomModal from "../../Components/Modal";
import { InputField } from '../../Components/TextInputs/InputField'
import MainButton from '../../Components/Buttons/MainButton'

import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Lottie from "lottie-react";

import './styles.css'

const Profile = () => {
  const navigate = useNavigate();

  // Modal Show Start
  const [modalShow, setModalShow] = useState(false);
  const showModal = (e) => {
    e.preventDefault()
    setModalShow (true)
  }
  const hideModal = () => {
    setModalShow (false)
  }

  // Modal Profile Update
  const profileUpdate = () => {
    setModalShow(false)
    navigate('/profile')
  }

  return (
    <>
    <section className="profile-page">
      <div className="page-title">
        <div className="row">
          <div className="col-12 col-sm-12 mb-4">
            <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-pack" onClick={() => navigate(-1)} /> Edit Profile Information</h2>
          </div>
        </div>
      </div>
      <div className="row">
      <div class="detail-block media d-block">
            <div class="media-left flex-shrink-0 mb-4 mb-lg-4">
                <div class="profile-img text-center m-auto m-md-0">
                    <div class="attached">
                    <img src={images.avatarImage} alt="avatar" className='img-fluid ml-0' />
                      <button name="file" class="btn camera-btn" onclick="document.getElementById('upload').click()">
                        <FontAwesomeIcon icon={faCamera} />
                      </button>
                      <input type="file" id="upload" name="file" />
                    </div>
                </div>
            </div>
            <div class="media-body flex-grow-1 ps-0 pt-4">
                <form action="">
                    <div class="row">
                        <div class="col-12 col-lg-6 col-xl-6 col-xxl-5 align-self-center mb-4">
                          <InputField
                            id={"fullname"}
                            labelText={"Full Name"}
                            type={"text"}
                            value={"Full Name"}
                            required
                           />
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-12 col-lg-6 col-xl-6 col-xxl-5 align-self-center mb-4">
                        <InputField
                            id={""}
                            labelText={"Email"}
                            type={"email"}
                            readonly={"true"}
                            placeholder={"Email"}
                           />

                        </div>
                    </div>
                    <div class="row">
                        <div class="col-12 mt-3">
                        <MainButton
                          btnType="button"
                          btnClass="btn-primary width-150"
                          btnText="Update"
                          onClick={showModal}
                        />                             
                        </div>
                    </div>
                </form>
            </div>
        </div>
      </div>
    </section>
      {/* Profile Update Modal  */}
      <CustomModal
        show={modalShow}
        onHide={hideModal}
       >
          <Modal.Header>
              <Modal.Title id="contained-modal-title-vcenter"></Modal.Title>
              <button type="button" className="btn close" onClick={hideModal}>
                <FontAwesomeIcon icon={faXmark}></FontAwesomeIcon> 
              </button>
            </Modal.Header>
            <Modal.Body className='px-5'>
              <Lottie className="mx-auto lottie-animation" animationData={images.checkMark} loop={true} />
              <h3 className="modal-title text-center mb-2 fw-medium position-relative">Profile Updated</h3>
              <h6 className="modal-title text-center mb-0 position-relative">Profile Updated Successfully</h6>
          </Modal.Body>
          <Modal.Footer className='border-0 pt-4 pb-4 text-center d-flex justify-content-center flex-column flex-sm-row align-items-stretch'>
              <Button variant="primary" onClick={profileUpdate}>Ok</Button>
          </Modal.Footer>
      </CustomModal>
    </>
  )
}

export default Profile
