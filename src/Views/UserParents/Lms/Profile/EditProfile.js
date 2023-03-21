import { React, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { images } from "../../../../Assets/Index";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera, faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { CustomModal } from "../../../../Components/Modal";
import { DropDown, InputField } from "../../../../Components/TextInputs/InputField";
import MainButton from "../../../../Components/Buttons/MainButton";
import LayoutSidebar from "../../../../Layouts/UserLayout/LayoutSidebar";
import { profileData } from "./Data/index"

import "./styles.css";

export const selectGender = [
  {value:"gender", label: "Select Gender"},
  {value:"male", label: "Male"},   
  {value:"female", label: "Female"},   
]
export const selectCountry = [
  {value:"country", label: "Select Country"},
  {value:"us", label: "US"},   
  {value:"uk", label: "UK"},   
]
export const selectState = [
  {value:"state", label: "Select State"},
  {value:"washington", label: "Washington"},   
  {value:"alaska", label: "Alaska"},   
]
export const selectCity = [
  {value:"city", label: "Select City"},
  {value:"seattle", label: "Seattle"},   
  {value:"chicago", label: "Chicago"},   
]

const LmsProfileEdit = () => {
  const navigate = useNavigate();

  // Modal Initialized
  const [updateModal, setupdateModal] = useState(false);

  // Modal Show Action
  const showModal = (e) => {
    e.preventDefault();
    setupdateModal(true);
  };
  // Modal Close Action
  const hideModal = () => {
    setupdateModal(false);
  };

  // Modal On Success Action
  const onSuccessAction = () => {
    setupdateModal(false);
    navigate("/lms/profile");
  };

  const [formData, setProfileData] = useState({...profileData});

  //console.log("Form Data",formData);  
  useEffect(()=>{
    setProfileData(formData)
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...formData, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(formData);
    // TODO: Add code to submit the form data to a server or API
  }




  return (
    <>
      <LayoutSidebar>
        <section className="profile-page">
          <div className="page-title">
            <div className="row">
              <div className="col-12 col-sm-12 mb-4">
                <h2 className="">
                  <FontAwesomeIcon
                    icon={faAngleLeft}
                    className="page-back"
                    onClick={() => navigate(-1)}
                  />
                  Edit Profile Information
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="detail-block media d-block">
              <div className="media-left flex-shrink-0 mb-4 mb-lg-4">
                <div className="profile-img text-center m-auto m-md-0">
                  <div className="attached">
                    <img
                      src={images.avatarImage}
                      alt="avatar"
                      className="img-fluid ml-0"
                    />
                    <button
                      name="file"
                      className="btn camera-btn"
                      onclick="document.getElementById('upload').click()"
                    >
                      <FontAwesomeIcon icon={faCamera} />
                    </button>
                    <input type="file" id="upload" name="file" />
                  </div>
                </div>
              </div>
              <div className="media-body flex-grow-1 ps-0 pt-4">
                <form onSubmit={handleSubmit}>
                  <Row>
                    <Col className="mb-3" sm={12} md={6} lg={5} xl={5} xxl={4}>
                      <InputField
                        id={"parentsName"}
                        name="name"
                        labelText={"Parent's Name"}
                        type={"text"}
                        value={formData.name || ""}
                        onChange={handleInputChange}
                        required
                      />
                    </Col>
                    <Col className="mb-3" sm={12} md={6} lg={5} xl={5} xxl={4}>
                      <InputField
                        id={"email"}
                        name="email"
                        labelText={"Email"}
                        type={"email"}
                        value={formData.email || ""}
                        onChange={handleInputChange}
                        required
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col className="mb-3" sm={12} md={6} lg={5} xl={5} xxl={4}>
                      <InputField
                        id={"phoneNumber"}
                        name="phoneNumber"
                        labelText={"Phone Number"}
                        type={"text"}
                        value={formData.phoneNumber || ""}
                        onChange={handleInputChange}
                        required
                      />
                    </Col>
                    <Col className="mb-3" sm={12} md={6} lg={5} xl={5} xxl={4}>
                      <InputField
                        id={"childName"}
                        name={"childName"}
                        labelText={"Child Name"}
                        type={"text"}
                        value={formData.childName || ""}
                        onChange={handleInputChange}
                        required
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col className="mb-3" sm={12} md={6} lg={5} xl={5} xxl={4}>
                      <InputField
                        id={"dob"}
                        name="dob"
                        labelText={"DOB"}
                        type={"date"}
                        value={formData.dob}
                        onChange={handleInputChange}
                        required
                      />
                    </Col>
                    <Col className="mb-3" sm={12} md={6} lg={5} xl={5} xxl={4}>
                      <DropDown
                          id="gender"
                          name="gender"
                          labelText={"Gender"}
                          selOpts={selectGender}
                          value={formData.gender}
                          onChange={handleInputChange}
                          required
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col className="mb-3" sm={12} md={6} lg={5} xl={5} xxl={4}>
                      <DropDown
                          id="country"
                          name="country"
                          labelText={"Country"}
                          selOpts={selectCountry}
                          value={formData.country}
                          onChange={handleInputChange}
                          required
                      />
                    </Col>
                    <Col className="mb-3" sm={12} md={6} lg={5} xl={5} xxl={4}>
                      <DropDown
                          id="state"
                          name="state"
                          labelText={"State"}
                          selOpts={selectState}
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col className="mb-3" sm={12} md={6} lg={5} xl={5} xxl={4}>
                      <DropDown
                          id="city"
                          name="city"
                          labelText={"City"}
                          selOpts={selectCity}
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                      />
                    </Col>
                    <Col className="mb-3" sm={12} md={6} lg={5} xl={5} xxl={4}>
                      <InputField
                        id={"zipCode"}
                        name={"zipCode"}
                        labelText={"Postal/Zip Code"}
                        type={"text"}
                        value={formData.zipCode || ""}
                        onChange={handleInputChange}
                        required
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col className="mb-3" sm={12} lg={10} xxl={8}>
                      <InputField
                        id="biography"
                        name="biography"
                        type="textarea"
                        labelText={"Biography"}
                        rows="5"
                        value={formData.biography}
                        onChange={handleInputChange}
                        required
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col sm={12} className="mt-3">
                    {/* <button type="submit">Submit</button> */}
                      <MainButton
                        btnType="button"
                        btnClass="btn-primary width-150"
                        btnText="Update"
                        onClick={showModal}
                      />
                    </Col>
                  </Row>
                </form>
              </div>
            </div>
          </div>
        </section>
      </LayoutSidebar>
      <CustomModal
        show={updateModal}
        onHide={hideModal}
        onSuccessAction={onSuccessAction}
        title="Profile Updated"
        text="Profile Updated Successfully"
        success
      />
    </>
  );
};

export default LmsProfileEdit;
