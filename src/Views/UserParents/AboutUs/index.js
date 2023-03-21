import { faImages } from '@fortawesome/free-solid-svg-icons';
import React from 'react'
import { Card } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { images } from '../../../Assets/Index';
import PageTitle from '../../../Components/PageTitle'
import Layout from '../../../Layouts/UserLayout/Layout'
import './styles.css'
const AboutUs = () => {
  return (
    <>
    <Layout>
    <PageTitle
        pageHeading="About Us"
        pageText="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since " />

        <section className="section about-us whowe-sec bg-white">
          <Container className='position-relative'>
              <Row>
                  <div className="col-12 col-md-6 col-lg-5 align-self-center">
                    <h4 className='section-title text-yellow mb-1'>Who We Are</h4>
                    <h2 className='section-title fw-medium mb-3'>Transform Your Life Through Online  Education</h2>
                    <div className="pe-1 pe-md-5">
                      <p className='section-text text-gray mb-3'>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.</p>
                    </div>
                    <div className="who-we-video d-flex">
                      <img src={images.whoWeVideo} alt="" className="align-self-start flex-shrink-0" />
                        <div className="video-info align-self-center ms-3 flex-grow-1">
                          <h5 className="mb-0 fw-medium">Watch Video From The Community How It Change Their Life</h5>
                        </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-7 d-flex justify-content-end">
                    <div className="img-wrapper position-relative">
                      <img src={images.whoWeImg} alt="" className="img-fluid" />
                    </div>
                  </div>
              </Row>
          </Container>
        </section>

        <section className="section about-us course-sec position-relative">
            <Container className='position-relative'>
                <Row>
                    <div className="col-12">
                        <div className="tutor-trait py-4 px-4">
                            <Row>
                                <div className="col-md-4">
                                    <Card className='bg-transparent border-0 text-center p-3'>
                                        <Card.Body>
                                            <Card.Title>
                                                <i className="icon-box flex-shrink-0 yellow">
                                                    <img src={images.tutor} alt="" className='img-fluid' />
                                                </i>
                                                <h3 className='text-white my-3'>Top Instructors</h3>
                                            </Card.Title>
                                            <Card.Text>
                                                <p className='text-white mb-0'>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et </p>
                                            </Card.Text>
                                        </Card.Body>
                                    </Card>
                                </div>
                                <div className="col-md-4">
                                    <Card className='bg-transparent border-0 text-center p-3'>
                                        <Card.Body>
                                            <Card.Title>
                                                <i className="icon-box flex-shrink-0 pink">
                                                    <img src={images.onlineLearning} alt="" className='img-fluid' />
                                                </i>
                                                <h3 className='text-white my-3'>Portable Program</h3>
                                            </Card.Title>
                                            <Card.Text>
                                                <p className='text-white mb-0'>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et </p>
                                            </Card.Text>
                                        </Card.Body>
                                    </Card>
                                </div>
                                <div className="col-md-4">
                                    <Card className='bg-transparent border-0 text-center p-3'>
                                        <Card.Body>
                                            <Card.Title>
                                                <i className="icon-box flex-shrink-0 blue">
                                                    <img src={images.award} alt="" className='img-fluid' />
                                                </i>
                                                <h3 className='text-white my-3'>Improve Quickly</h3>
                                            </Card.Title>
                                            <Card.Text>
                                                <p className='text-white mb-0'>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et </p>
                                            </Card.Text>
                                        </Card.Body>
                                    </Card>
                                </div>
                            </Row>
                        </div>
                    </div>
                </Row>
                <Row className='mt-5 pt-4'>
                    <div className="col-12 col-md-5 col-lg-4">
                    <h4 className='section-title text-yellow mb-1'>Our Core Value</h4>
                    <h2 className='section-title fw-medium'>We're redefining early child care education</h2>
                    </div>
                    <div className="col-12 col-md-7 col-lg-8">
                    <div className="row">
                        <div className="col-lg-6 edu-steps mb-5 pb-4">
                        <div className="d-flex">
                            <div className="number-count flex-shrink-0 yellow">01</div>
                            <div className="align-self-center ms-3 flex-grow-1 pe-3">
                            <h5 className="mb-2 text-blue">Active Learning</h5>
                            <p className='text-gray mb-0'>Children lovew this class room as it has many joyful courses</p>
                            </div>
                        </div>
                        </div>
                        <div className="col-lg-6 edu-steps mb-5 pb-4">
                        <div className="d-flex">
                            <div className="number-count flex-shrink-0 blue">01</div>
                            <div className="align-self-center ms-3 flex-grow-1 pe-3">
                            <h5 className="mb-2">Funny & Happy</h5>
                                <p className='text-gray mb-0'>Children lovew this class room as it has many joyful courses</p>
                            </div>
                        </div>
                        </div>
                        <div className="col-lg-6 edu-steps mb-5 pb-4">
                        <div className="d-flex">
                            <div className="number-count flex-shrink-0 pink">03</div>
                            <div className="align-self-center ms-3 flex-grow-1 pe-3">
                            <h5 className="mb-2">Expert Teachers</h5>
                                <p className='text-gray mb-0'>Children lovew this class room as it has many joyful courses</p>
                            </div>
                        </div>
                        </div>
                        <div className="col-lg-6 edu-steps mb-5 pb-4">
                        <div className="d-flex">
                            <div className="number-count flex-shrink-0 red">04</div>
                            <div className="align-self-center ms-3 flex-grow-1 pe-3">
                            <h5 className="mb-2">Latest Skills</h5>
                                <p className='text-gray mb-0'>Children lovew this class room as it has many joyful courses</p>
                            </div>
                        </div>
                        </div>
                    </div>
                    </div>
                </Row>
            </Container>
        </section>
    </Layout>
    </>
  )
}

export default AboutUs