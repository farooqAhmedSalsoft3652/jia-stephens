import React from 'react'
import {Nav } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'
import { images } from '../../../Assets/Index'

import Navbar from 'react-bootstrap/Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';

import './styles.css'

const Footer = () => {
	
	const email = 'sample@gmail.com';

  return (
    <>
    <footer id="footer" className="position-relative">
        <div className="footer-widgets">
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-6 col-lg-4 align-items-center mb-4 mb-md-0 align-items-stretch">
						<div className="widget image-widget text-left w-100">
							<img src={images.footerLogo} className='img-fluid' alt="" />
							<div className="w-100 pe-lg-5">
								<p className="mt-3 text-white">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore .</p>
								<div className="social-icons">
									<Link to="facebook.com" target="_blank">
										<FontAwesomeIcon icon={faFacebookF} />
									</Link>
									<Link to="facebook.com" target="_blank">
										<FontAwesomeIcon icon={faTwitter} />
									</Link>
									<Link to="facebook.com" target="_blank">
										<FontAwesomeIcon icon={faInstagram} />
									</Link>
								</div>
							</div>

						</div>
					</div>
                    
                    <div className="col-12 col-md-6 col-lg-3 mt-lg-0 mt-4">
						<div className="widget mt-lg-5">
							<h3 className="widget-title fw-bold mb-3 mb-lg-4">Courses</h3>
							<Nav as="ul" className="">
								<Nav.Item as="li">
									<NavLink to="#/">Martial Arts Leadership</NavLink>
								</Nav.Item>
								<Nav.Item as="li">
									<NavLink to="#/">Modern Art & Ideas</NavLink>
								</Nav.Item>
								<Nav.Item as="li">
									<NavLink to="#/">Healing with the Arts</NavLink>
								</Nav.Item>
								<Nav.Item as="li">
									<NavLink to="#/">What Is Contemporary Art?</NavLink>
								</Nav.Item>
							</Nav>
						</div>
					</div>
                    <div className="col-12 col-md-6 col-lg-2 mt-lg-0 mt-4">
						<div className="widget mt-lg-5">
							<h3 className="widget-title fw-bold mb-3 mb-lg-4">Quick Links</h3>
							<Nav as="ul" className="">
								<Nav.Item as="li">
									<NavLink to="/">Home</NavLink>
								</Nav.Item>
								<Nav.Item as="li">
									<NavLink to="/course">Courses</NavLink>
								</Nav.Item>
								<Nav.Item as="li">
									<NavLink to="/contact-us">Contact Us</NavLink>
								</Nav.Item>
								<Nav.Item as="li">
									<NavLink to="/about-us">About Us</NavLink>
								</Nav.Item>
								<Nav.Item as="li">
									<NavLink to="/faq">Faq</NavLink>
								</Nav.Item>
							</Nav>
						</div>
					</div>
					<div className="col-12 col-md-6 col-lg-3 mt-lg-0 mt-4">
						<div className="widget contact-info mt-lg-5">
							<h3 className="widget-title fw-bold mb-3 mb-lg-4">Contact Us</h3>
							<Nav as="ul" className="">
								<Nav.Item as="li">
									<a href="tel:123456789">
										<FontAwesomeIcon icon={faPhone} /> 000-000-0000
									</a>
								</Nav.Item>
								<Nav.Item as="li">
									<a href={`mailto:info@gmail.com`}><FontAwesomeIcon icon={faEnvelope} /> {email}</a>
								</Nav.Item>
							</Nav>
						</div>
					</div>
                </div>
            </div>
        </div>
        <div className="footer-info">
			<div className="container">
				<div className="row">
					<div className="col-12 col-md-12 text-center info">
						<div className="border-top py-3">
							<address>Copyright © 2022 Learning All Rights Reserved.</address>
						</div>
					</div>
				</div>
			</div>
		</div>
    </footer>
    </>
  )
}

export default Footer