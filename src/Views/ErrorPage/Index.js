import React from 'react'
import { images } from '../../Assets/Index';
// import { useNavigate } from 'react-router-dom';

const ErrorPage = () => {
  return (
    <>
    <section id="error-404" className="error-404 not-found">
        <div className="content-body bg-white rounded-10 shadow-sm p-4 p-lg-5">
            <div className="row">
                <div className="col-12">
                    <div className="page-content">
                        <h2 className="text-uppercase text-dark">oops!</h2>
                        <h2 className="text-uppercase text-dark">page not found</h2>
                        <img src={images.errorImg} alt="" className="mt-3" />
                        <button className='main-btn my-2'> Go Back </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}
export default ErrorPage;
