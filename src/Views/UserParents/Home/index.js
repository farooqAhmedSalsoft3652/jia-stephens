import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { ListGroup } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Slider from "react-slick";
import Row from 'react-bootstrap/Row';
import Card from 'react-bootstrap/Card';

import Layout from '../../../Layouts/UserLayout/Layout';
import { images } from '../../../Assets/Index';
import MainButton from '../../../Components/Buttons/MainButton';

import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import './styles.css';

const Home = () => {

  // useEffect(() => {
  //   console.log("useEffect running...");
  //   window.location.replace("/user.html");
  // }, []);

  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "60px",
    slidesToShow: 5,
    speed: 500,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: false,
          centerPadding: "0px",
        }
      }
    ]
  };

  return (
    <>
    <Layout>

      <div className="header-banner position-relative">
          <div className="container">
              <div className="row">
                  <div className="col-12 col-md-6 col-xl-5">
                      <div className="header-slide position-relative">
                          <h2 className="mb-2 text-white fw-medium mb-3">Best Way To Improve Learning Experience</h2>
                          <p className="text-white mb-3">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since </p>
                          <Link className="btn btn-primary mt-2 wow animate__fadeInUp" to="contact-us.php">Get Started</Link>
                      </div>
                  </div>
                  <div className="col-12 col-md-6 col-xl-7 d-none d-md-flex justify-content-end banner-img">
                      <img src={images.bannerImg} alt="" />
                      <div className="d-none social-media d-lg-block align-self-center px-4">
                        <img src={images.socialMedia} alt="" className='img-fluid' />
                      </div>
                  </div>

              </div>
          </div>
      </div>
      <section className="section clientlogo-sec">
        <Container>
          <Row>
            <div className="col-12">
            <ListGroup bsPrefix="list-unstyled d-flex justify-content-between align-items-center flex-fill p-0 mb-0" as="ul">
              <ListGroup.Item as="li">
                <img src={images.clientLogo1} alt="" />
              </ListGroup.Item>
              <ListGroup.Item as="li">
                <img src={images.clientLogo2} alt="" />
              </ListGroup.Item>
              <ListGroup.Item as="li">
                <img src={images.clientLogo3} alt="" />
              </ListGroup.Item>
              <ListGroup.Item as="li">
                <img src={images.clientLogo4} alt="" />
              </ListGroup.Item>
              <ListGroup.Item as="li">
                <img src={images.clientLogo5} alt="" />
              </ListGroup.Item>
            </ListGroup>
            </div>
          </Row>
        </Container>
      </section>
      <section className="section course-sec position-relative">
          <Container className='position-relative'>
              <Row>
                  <div className="col-12 col-md-5 col-lg-4">
                    <h4 className='section-title text-yellow mb-1'>Our Core Value</h4>
                    <h2 className='section-title fw-medium'>We're redefining early child care education</h2>
                  </div>
                  <div className="col-12 col-md-7 col-lg-8">
                    <div className="row">
                      <div className="col-lg-6 edu-steps mb-5 pb-2">
                        <div className="d-flex">
                          <div className="number-count flex-shrink-0 yellow">01</div>
                          <div className="align-self-center ms-3 flex-grow-1 pe-3">
                            <h5 className="mb-2 text-blue">Active Learning</h5>
                            <p className='text-gray mb-0'>Children lovew this class room as it has many joyful courses</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6 edu-steps mb-5 pb-2">
                        <div className="d-flex">
                          <div className="number-count flex-shrink-0 blue">01</div>
                          <div className="align-self-center ms-3 flex-grow-1 pe-3">
                            <h5 className="mb-2">Funny & Happy</h5>
                             <p className='text-gray mb-0'>Children lovew this class room as it has many joyful courses</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6 edu-steps mb-5 pb-2">
                        <div className="d-flex">
                          <div className="number-count flex-shrink-0 pink">03</div>
                          <div className="align-self-center ms-3 flex-grow-1 pe-3">
                            <h5 className="mb-2">Expert Teachers</h5>
                             <p className='text-gray mb-0'>Children lovew this class room as it has many joyful courses</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-6 edu-steps mb-5 pb-2">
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
      <section className="section featured-sec">
          <Container>
              <Row>
                  <div className="col-12 col-lg-6 text-center mx-auto mb-4">
                    <h4 className='section-title text-yellow mb-1'>Courses</h4>
                    <h2 className='section-title fw-medium mb-1'>Featured Courses</h2>
                    <p className='text-gray mb-0'>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. </p>
                  </div>
                  <div className="col-12">
                    <Row>
                      <div className="col-lg-4 mb-4">
                        <Card className='course-card border-0'>
                          <Card.Header className='bg-transparent p-0'>
                          <img src={images.featured1} alt="" />
                          </Card.Header>
                          <Card.Body className='position-relative'>
                            <div className="price d-flex align-items-center justify-content-center my-1">
                                  <h4 className="mb-0 d-inline-block fw-medium">$120</h4>
                            </div>
                            <span className='cat-tag blue d-inline-block mb-2'>Arts & Crafts</span>
                            <h3 className='mb-2'>Expressive Art</h3>
                            <p className='mb-0 text-gray'>Lorem ipsum dolor sit amet, consetetur sadipsc elitr, sed diam nonumy eirmod</p>  
                            <hr />                                  
                          </Card.Body>
                          <Card.Footer className="bg-transparent py-3 border-0 pt-0">
                            <div className="author border-0 d-flex">
                              <img className="allign-slf-start img-fluid" src={images.avatarImage}  alt="" />
                              <div className="author-body align-self-center ms-3">
                                <h6 className="mb-0 text-blue">By: Andrew Hackson</h6>
                              </div>
                            </div>
                          </Card.Footer>
                        </Card>
                      </div>
                      <div className="col-lg-4 mb-4">
                        <Card className='course-card border-0'>
                          <Card.Header className='bg-transparent p-0'>
                          <img src={images.featured2} alt="" />
                          </Card.Header>
                          <Card.Body className='position-relative'>
                            <div className="price d-flex align-items-center justify-content-center my-1">
                                  <h4 className="mb-0 d-inline-block fw-medium">$120</h4>
                            </div>
                            <span className='cat-tag red d-inline-block mb-2'>Arts & Crafts</span>
                            <h3 className='mb-2'>Imaginative Art</h3>
                            <p className='mb-0 text-gray'>Lorem ipsum dolor sit amet, consetetur sadipsc elitr, sed diam nonumy eirmod</p>  
                            <hr />                                  
                          </Card.Body>
                          <Card.Footer className="bg-transparent py-3 border-0 pt-0">
                            <div className="author border-0 d-flex">
                              <img className="allign-slf-start img-fluid" src={images.avatarImage} alt="" />
                              <div className="author-body align-self-center ms-3">
                                <h6 className="mb-0 text-blue">By: Andrew Hackson</h6>
                              </div>
                            </div>
                          </Card.Footer>
                        </Card>
                      </div>
                      <div className="col-lg-4 mb-4">
                        <Card className='course-card border-0'>
                          <Card.Header className='bg-transparent p-0'>
                          <img src={images.featured3} alt="" />
                          </Card.Header>
                          <Card.Body className='position-relative'>
                            <div className="price d-flex align-items-center justify-content-center my-1">
                                  <h4 className="mb-0 d-inline-block fw-medium">$120</h4>
                            </div>
                            <span className='cat-tag green d-inline-block mb-2'>Arts & Crafts</span>
                            <h3 className='mb-2'>Paper Art</h3>
                            <p className='mb-0 text-gray'>Lorem ipsum dolor sit amet, consetetur sadipsc elitr, sed diam nonumy eirmod</p>  
                            <hr />                                  
                          </Card.Body>
                          <Card.Footer className="bg-transparent py-3 border-0 pt-0">
                            <div className="author border-0 d-flex">
                              <img className="allign-slf-start img-fluid" src={images.avatarImage} alt="" />
                              <div className="author-body align-self-center ms-3">
                                <h6 className="mb-0 text-blue">By: Andrew Hackson</h6>
                              </div>
                            </div>
                          </Card.Footer>
                        </Card>
                      </div>
                    </Row>
                  </div>
                  <div className="col-12 text-center mt-3">
                    <MainButton
                    type="button"
                    btnText="View All"
                    btnClass="btn-primary px-5"
                     />
                  </div>
              </Row>
          </Container>
      </section>

      <section className="section whowe-sec bg-white">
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

      <section className="section categories-sec">
          <Container fluid>
              <Row>
                  <div className="col-12 col-lg-6 text-center mx-auto mb-4">
                    <h2 className='section-title fw-medium mb-3'>Popular Categories</h2>
                    <p className='text-gray mb-0'>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. </p>
                  </div>
                  <div className="col-12">
                      <Slider {...settings}>
                        <div className='cat-slide'>
                          <img src={images.catImg1} alt="" className='img-fluid' />
                          <div className="cat-name text-center">
                            Arts & Crafts 1
                          </div>
                        </div>
                        <div className='cat-slide'>
                          <img src={images.catImg2} alt="" className='img-fluid' />
                          <div className="cat-name text-center">
                            Arts & Crafts
                          </div>
                        </div>
                        <div className='cat-slide'>
                          <img src={images.catImg3} alt="" className='img-fluid' />
                          <div className="cat-name text-center">
                            Arts & Crafts
                          </div>
                        </div>
                        <div className='cat-slide'>
                          <img src={images.catImg4} alt="" className='img-fluid' />
                          <div className="cat-name text-center">
                            Arts & Crafts
                          </div>
                        </div>
                        <div className='cat-slide'>
                          <img src={images.catImg5} alt="" className='img-fluid' />
                          <div className="cat-name text-center">
                            Arts & Crafts
                          </div>
                        </div>
                        <div className='cat-slide'>
                          <img src={images.catImg6} alt="" className='img-fluid' />
                          <div className="cat-name text-center">
                            Arts & Crafts
                          </div>
                        </div>
                      </Slider>
                  </div>
              </Row>
          </Container>
      </section>

      <section className="section get-started-sec">
          <Container>
              <Row>
                  <div className="col-12 col-lg-11 text-center mx-auto mb-4">
                    <div className="get-started position-relative">
                      <Row>
                        <div className="col-12 col-md-11 col-lg-9 col-xl-7 mx-auto">
                          <h2 className='section-title fw-medium mb-4 text-white'>Enhance Your Learning In The Best Way</h2>
                          <p className='text-white mb-4'>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.  </p>
                        </div>
                        <div className="col-12 col-md-11 col-lg-9 col-xl-7 mx-auto">
                          <MainButton
                            type="button"
                            btnText="Get Started"
                            btnClass="btn-primary px-5"
                            />
                        </div>
                      </Row>
                    </div>
                  </div>
              </Row>
          </Container>
      </section>

    </Layout>
    </>
  )
}

export default Home



    