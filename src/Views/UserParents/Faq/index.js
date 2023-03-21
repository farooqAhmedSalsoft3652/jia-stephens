import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import Accordion from 'react-bootstrap/Accordion';
import PageTitle from '../../../Components/PageTitle'
import Layout from '../../../Layouts/UserLayout/Layout'
import { faqData } from './Data';


import './styles.css'
const Faq = () => {
    
    const [faq, setfaqData] = useState([])
    useEffect(()=>{
        setfaqData(faqData)
    },[])

    return (
    <>
    <Layout>
    <PageTitle 
        pageHeading="Faq"
        pageText="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since " />
        <section className="section position-relative">
            <Container>
                <Accordion>
                    <Row>
                    {
                        faq.map((item, index)=>(
                            <Col xs={12} md={6} className="mb-4" key={index}>
                                <Accordion.Item eventKey={index}>
                                    <Accordion.Header>{item.faqTitle}</Accordion.Header>
                                    <Accordion.Body>
                                        {item.courseAnswer}
                                    </Accordion.Body>
                                </Accordion.Item>
                            </Col>
                        ))
                    }
                    </Row>
                </Accordion>
            </Container>
        </section>
    </Layout>
    
    </>
  )
}

export default Faq