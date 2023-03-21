import React, { useState, useEffect } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { images } from '../../../Assets/Index'
import Layout from '../../../Layouts/UserLayout/Layout'
import CourseCard from '../../../Components/CourseCard';

import {courseData} from './Data';


// import Sonnet from '../../components/Sonnet';


const CourseTutor = () => {

  const  [courseInfo, setData] = useState([])
    useEffect(() =>{
        setData(courseData)
    },[])

    const [key, setKey] = useState('home');

  return (
    <>
        <Layout>
            <section className="section tutor-page position-relative bg-white">
                <Container>
                    <Row>
                        <Col lg={10} className="text-center mx-auto">
                            <div className="profile-img mx-auto mb-3">
                              <div className="profile-img-shade">
                                <img src={images.avatarImage} alt="" />
                              </div>
                            </div>
                            <h3 className='mb-2'>Henry Marthon</h3>
                            <p className='text-gray'>Backed: 10 Courses-Since: Jan 2021</p>
                            <Tabs
                            id="controlled-tab-example"
                            activeKey={key}
                            onSelect={(k) => setKey(k)}
                            className="about-tutor-tabs mt-4 mb-4"
                          >
                            <Tab eventKey="home" title="About" className='text-center'>
                              <h3 className='mb-3'>Biography</h3>
                              <p className='text-gray lh-base'>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.</p>
                            
                            </Tab>
                            <Tab eventKey="profile" title="Courses">
                              <Row>
                                {courseInfo.map((item, index) =>(
                                  <Col xs={12} lg={4} className="mt-4 mt-md-5" key={index}>
                                        <CourseCard data={item} />
                                    </Col>
                                ))}
                              </Row>
                            </Tab>
                          </Tabs>
                        </Col>
                    </Row>
                </Container>
            </section>
        </Layout>
    </>
  )
}

export default CourseTutor