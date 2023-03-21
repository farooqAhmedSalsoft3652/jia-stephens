import { React, useState } from "react";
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
import { useEffect } from "react";

const LmsProfileEdit = () => {


  const [formData, setFormData] = useState(profileData);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <>
      <LayoutSidebar>
       
      <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Full Name"
        
        value={formData.name}
        onChange={handleInputChange}
        name="name"
      />
      <input
        type="email"
        placeholder="Email Address"
        
        value={formData.email}
        onChange={handleInputChange}
        name="email"
      />
      <input
        type="password"
        placeholder="New Password"
        
        value={formData.password}
        onChange={handleInputChange}
        name="password"
      />
      <button type="submit">Save Changes</button>
    </form>
        
      </LayoutSidebar>
      
    </>
  );
};

export default LmsProfileEdit;
