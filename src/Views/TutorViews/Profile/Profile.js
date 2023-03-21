import React from 'react'
import { Link } from 'react-router-dom'
import { images } from '../../../Assets/Index'
import TutorLayout from '../../../Layouts/TutorLayout/Layout'
import './styles.css'

const Profile = () => {
  return (
    <>
    <TutorLayout>
      <section className="profile-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className="">Profile Information</h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="detail-block media d-block">
            <div className="media-left flex-shrink-0 mb-5 mb-lg-0">
                <div className="profile-img text-center m-auto m-md-0">
                    <img src={images.avatarImage} alt="avatar" className='img-fluid ml-0' />
                    <Link to="/change-password" className="change-pass-link d-block mt-3">Change Password</Link>
                </div>
            </div>
            <div className="media-body flex-grow-1 ps-0 mt-4">
                <div className="row mb-3">
                    <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex">
                        <label for="" className='me-2'>Name</label>
                        <p>Elsa</p>
                    </div>
                </div>
                <div className="row mb-3">
                    <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex">
                        <label for=""  className='me-2'>Email Address</label>
                        <p>elsa@sample.com</p>
                    </div>
                </div>
                <div className="row mb-3">
                    <div className="col-12 col-lg-6 col-xl-6 col-xxl-6 lablename d-flex">
                        <label for=""  className='me-2'>Bio:</label>
                        <p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero</p>
                    </div>
                </div>
                <div className="row mb-3">
                    <div className="col-12 mt-3 d-flex text-center">
                        <div className="d-flex flex-column">
                            <Link to="/edit-profile" className="btn btn-primary">Edit Profile</Link>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>
    </TutorLayout>
    </>
  )
}

export default Profile
