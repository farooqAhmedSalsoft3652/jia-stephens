import React from 'react'
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import './styles.css'

const CourseCard = ({data}) => {

    const { id, courseThumb, courseName, courseCategory, price, authorName, authorAvatar, courseDescription } = data
  
    return (
    <>
        <Card className='course-card border-0'>
            <Card.Header className='bg-transparent p-0'>
                <Link to={`/courses/course-details/${id}`}>
                    <img src={courseThumb} className="img-fluid" alt="" />
                </Link>
            </Card.Header>
            <Card.Body className='position-relative'>
            <div className="price d-flex align-items-center justify-content-center my-1">
                    <h4 className="mb-0 d-inline-block fw-medium">${price}</h4>
            </div>
            <span className='cat-tag blue d-inline-block mb-2'>{courseCategory}</span>
            <h3 className='mb-2'>{courseName}</h3>
            <p className='mb-0 text-gray'>
                {  
                courseDescription.length > 100 ?
                    `${courseDescription.substring(0, 100)}...`
                    : courseDescription
                }
            </p>  
            <hr />                                  
            </Card.Body>
            <Card.Footer className="bg-transparent py-3 border-0 pt-0">
            <div className="author border-0 d-flex">
                <img className="allign-slf-start" src="/jia-stephens/static/media/profile-avatar.2c037b5c1870280a343d.png" alt="" />
                <div className="author-body align-self-center ms-3">
                    <h6 className="mb-0 text-blue">By: {authorName}</h6>
                </div>
            </div>
            </Card.Footer>
        </Card>
    </>
  )
}

export default CourseCard
