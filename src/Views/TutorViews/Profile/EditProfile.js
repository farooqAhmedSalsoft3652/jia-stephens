import {React, useState, } from 'react'
import { useNavigate } from 'react-router-dom'
import { images } from '../../../Assets/Index'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faCamera, faAngleLeft } from '@fortawesome/free-solid-svg-icons'
import {CustomModal} from "../../../Components/Modal";
import { InputField } from '../../../Components/TextInputs/InputField'
import MainButton from '../../../Components/Buttons/MainButton'
import TutorLayout from '../../../Layouts/TutorLayout/Layout'

import './styles.css'

const Profile = () => {
  const navigate = useNavigate();

  // Modal Initialized
  const [updateModal, setupdateModal] = useState(false);

  // Modal Show Action
  const showModal = (e) => {
    e.preventDefault()
    setupdateModal (true)
  }
  // Modal Close Action
  const hideModal = () => {
    setupdateModal (false)
  }
  // Modal On Success Action
  const onSuccessAction = () => {
    setupdateModal(false)
    navigate('/profile')
  }
  // Modal ON Confirm Action
  const onConfirm =() =>{
    setupdateModal(false)
  }
  return (
    <>
    <TutorLayout>
      <section className="profile-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className=""><FontAwesomeIcon icon={faAngleLeft} className="page-back" onClick={() => navigate(-1)} /> Edit Profile Information</h2>
            </div>
          </div>
        </div>
        <div className="row">
        <div className="detail-block media d-block">
              <div className="media-left flex-shrink-0 mb-4 mb-lg-4">
                  <div className="profile-img text-center m-auto m-md-0">
                      <div className="attached">
                      <img src={images.avatarImage} alt="avatar" className='img-fluid ml-0' />
                        <button name="file" className="btn camera-btn" onclick="document.getElementById('upload').click()">
                          <FontAwesomeIcon icon={faCamera} />
                        </button>
                        <input type="file" id="upload" name="file" />
                      </div>
                  </div>
              </div>
              <div className="media-body flex-grow-1 ps-0 pt-4">
                  <form action="">
                      <div className="row">
                          <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 align-self-center mb-4">
                            <InputField
                              id={"name"}
                              labelText={"Name"}
                              type={"text"}
                              value={"Name"}
                              required
                            />
                          </div>
                      </div>
                      <div className="row">
                          <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 align-self-center mb-4">
                          <InputField
                              id={""}
                              labelText={"Email"}
                              type={"email"}
                              readOnly={"true"}
                              placeholder={"Email"}
                              value="jessica ake@sample.com"
                              readonly
                            />
                          </div>
                      </div>
                      <div className="row">
                          <div className="col-12 col-lg-6 col-xl-6 col-xxl-5 align-self-center mb-4">
                          <InputField
                              id={""}
                              labelText={"Email"}
                              type={"textarea"}
                              readOnly={"true"}
                              placeholder={"Email"}
                              rows="5"
                              value="Lorem ipsum dolor sit.."
                            />

                          </div>
                      </div>
                      <div className="row">
                          <div className="col-12 mt-3">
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
    </TutorLayout>
    <CustomModal
      show={updateModal}
      onHide={hideModal}
      
      onSuccessAction={onSuccessAction}
      onConfirm={onConfirm}

      title="Profile Updated"
      text='Profile Updated Successfully'

      success
      />
    </>
  )
}

export default Profile
