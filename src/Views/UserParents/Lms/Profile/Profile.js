import React from 'react'
import { Link } from 'react-router-dom'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { images } from '../../../../Assets/Index'
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar'
import './styles.css'

const LmsProfile = () => {
  return (
    <>
    <LayoutSidebar>
      <section className="profile-page">
        <div className="page-title">
          <div className="row">
            <div className="col-12 col-sm-12 mb-4">
              <h2 className="">My Profile</h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="detail-block media d-block">
            <div className="media-left flex-shrink-0 mb-3 mb-md-3">
                <div className="profile-img ">
                    <img src={images.avatarImage} alt="avatar" className='img-fluid ml-0' />
                    <Link to="/lms/profile/change-password" className="change-pass-link d-block mt-3">Change Password</Link>
                </div>
            </div>
            <div className="media-body flex-grow-1 ps-0 mt-4">
                <Row className="mb-3">
                  <Col className='d-xl-flex mb-3' sm={12} md={5} xxl={4}>
                    <h6 className='me-2 mb-0'>First Name:</h6>
                    <p className='mb-0'>Jessica Robbin</p>
                  </Col>
                  <Col className='d-xl-flex' sm={12} md={5} xxl={4}>
                    <h6 className='me-2 mb-0'>Email:</h6>
                    <p className='mb-0'>jessicaake@sample.com</p>
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col className='d-xl-flex mb-3' sm={12} md={5} xxl={4}>
                    <h6 className='me-2 mb-0'>Phone Number:</h6>
                    <p className='mb-0'>0000-000-0000000</p>
                  </Col>
                  <Col className='d-xl-flex' sm={12} md={5} xxl={4}>
                    <h6 className='me-2 mb-0'>Child Name:</h6>
                    <p className='mb-0'>Alton Prescott</p>
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col className='d-xl-flex mb-3' sm={12} md={5} xxl={4}>
                    <h6 className='me-2 mb-0'>DOB:</h6>
                    <p className='mb-0'>mm/dd/yyyy</p>
                  </Col>
                  <Col className='d-xl-flex' sm={12} md={5} xxl={4}>
                    <h6 className='me-2 mb-0'>Gender:</h6>
                    <p className='mb-0'>Male</p>
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col className='d-xl-flex mb-3' sm={12} md={5} xxl={4}>
                    <h6 className='me-2 mb-0'>Country:</h6>
                    <p className='mb-0'>US</p>
                  </Col>
                  <Col className='d-xl-flex' sm={12} md={5} xxl={4}>
                    <h6 className='me-2 mb-0'>State:</h6>
                    <p className='mb-0'>Washington</p>
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col className='d-xl-flex mb-3' sm={12} md={5} xxl={4}>
                    <h6 className='me-2 mb-0'>City:</h6>
                    <p className='mb-0'>Seattle</p>
                  </Col>
                  <Col className='d-xl-flex' sm={12} md={5} xxl={4}>
                    <h6 className='me-2 mb-0'>Postal/Zip Code:</h6>
                    <p className='mb-0'>98101</p>
                  </Col>
                </Row>
                <Row className="mb-3">
                  <Col className='d-xl-flex mb-3' sm={12} md={7} xxl={6}>
                      <h6 className='me-2 mb-0'>Biography</h6>
                      <p className='mb-0'>Lorem ipsum dolor sit amet, 
consectetur adipiscing elit. Aenean euismod bibendum</p>
                    </Col>
                </Row>
                <div className="row mb-3">
                    <div className="col-12 d-flex text-center">
                        <div className="d-flex flex-column">
                            <Link to="/lms/profile/edit-profile" className="btn btn-primary">Edit Profile</Link>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>
    </LayoutSidebar>
    </>
  )
}

export default LmsProfile
