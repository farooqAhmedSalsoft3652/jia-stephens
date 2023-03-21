import {React, useEffect, useState } from 'react'
import { Container, Row } from 'react-bootstrap';
import Pagination from 'react-bootstrap/Pagination';
import CourseCard from '../../../Components/CourseCard';
import PageTitle from '../../../Components/PageTitle';
import { DropDown, InputField } from '../../../Components/TextInputs/InputField';
import Layout from '../../../Layouts/UserLayout/Layout';
import {courseData} from './Data';




export const selCat = [
    {value:"select", label: "Select"},
    {value:"arts&Crafts", label: "Arts & Crafts"},
    {value:"music", label: "Music"},
    {value:"film", label: "Film"},
  ]

export const selCourseStart = [
    {value:"start", label: "Start"},
    {value:"2021", label: "2021"},
    {value:"2022", label: "2022"},
  ]
export const selSort = [
    {value:"select", label: "Select"},
    {value:"newest", label: "Newest"},
    {value:"popularity", label: "Popularity"},
  ]

const CoursesUser = () => {

    const  [courseInfo, setData] = useState([])
    useEffect(() =>{
        setData(courseData)
    },[])

    let active = 2;
    let items = [];
    for (let number = 1; number <= 5; number++) {
      items.push(
        <Pagination.Item key={number} active={number === active}>
          {number}
        </Pagination.Item>,
      );
    }

  return (
    <>
    <Layout>
        <PageTitle
        pageHeading="Arts & Crafts"
        pageText="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since" />
        <section className='courses-category pb-5 bg-white'>
            <Container>
                <Row>
                    <div className="col-12">
                        <div className="category-filter d-lg-flex p-3">
                            <div className="flex-grow-1 d-lg-flex">
                                <div className="me-0 my-2 my-lg-0 my-xxl-2 me-lg-3 me-xxl-4 input-column">
                                    <div className="d-block d-xxl-flex">
                                        <DropDown selOpts={selCat}
                                        labelText="Category:"
                                        labelClass="mb-0 align-self-center pe-3" />
                                    </div>
                                </div>
                                <div className="me-0 my-2 my-lg-0 my-xxl-2 me-lg-3 me-xxl-4 input-column">
                                    <div className="d-block d-xxl-flex">
                                        <DropDown selOpts={selCourseStart}
                                            labelText="Courses start from:"
                                            labelClass="mb-0 align-self-center pe-3"
                                        />
                                    </div>
                                </div>
                                <div className="me-0 my-2 my-lg-0 my-xxl-2 me-lg-3 me-xxl-4 input-column">
                                    <div className="d-block d-xxl-flex">
                                        <DropDown selOpts={selSort}
                                            labelText="Sort by:"
                                            labelClass="mb-0 align-self-center pe-3"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex-shrink-0 mt-4 mt-lg-4 my-xxl-2">
                                <div className="search-wrap flex-grow-1">
                                    <InputField
                                    type={"search"}
                                    placeholder={"Search"}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </Row>
                <Row>
                    {courseInfo.map((item, index) =>(
                        <div className="col-12 col-lg-4 mt-4 mt-md-5" key={index}>
                            <CourseCard data={item} />
                        </div>
                    ))}
                </Row>
                <Row className='mt-6'>
                    <div className="col-sm-12 col-xl-5 align-self-center text-center text-xl-start">
                        <div className="fw-medium">Showing 05 Out Of 50 Entries</div>
                    </div>
                    <div className="col-sm-12 col-xl-7 d-flex justify-content-center justify-content-xl-end">
                        <div className="paginate">
                            <Pagination>
                                <Pagination.Prev />
                                <Pagination className="mb-2">{items}</Pagination>
                                <Pagination.Next />
                            </Pagination>
                        </div>
                    </div>
                </Row>
            </Container>
        </section>
    </Layout>
    </>
  )
}

export default CoursesUser