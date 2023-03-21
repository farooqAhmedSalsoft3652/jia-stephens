import {React, useState, useEffect} from "react";
import { Link } from "react-router-dom";
import { faEllipsisV, faEye, faCheck,faBan, faPencil } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, Dropdown } from "react-bootstrap";
import Form from 'react-bootstrap/Form';
import Layout from '../../../Layouts/AdminLayout/Layout'
import CustomTables from "../../../Components/Table/CustomTables";
import {CustomModal, FormCustomModal} from "../../../Components/Modal";
import { catData } from "./Data/data";
import { DropDown, InputField } from "../../../Components/TextInputs/InputField";
import './index.css'


export const selCat = [
    {value:"Select Category", label: "Select Category"},
    {value:"category", label: "Category 1"},
    {value:"category", label: "Category 2"},
    {value:"category", label: "Category 3"},
  ]

const Categories = (props) => { 

    const [tableData, setData] = useState([]);
  
    useEffect(() => {
      setData(catData);
    }, []);
    
    const tableHeader = [
      "S.No.",
      "Category Name",
      "Added On",
      "Status",
      "Action",
  ];

  
      // Modal Initialized
      const [activeCategory, setActiveCategory] = useState(false);
      const [activeCategoryConfirm, setActiveCategoryConfirm] = useState(false);
  
      const [inActiveCategory, setInActiveCategory] = useState(false);
      const [inActiveCategoryConfirm, setInActiveCategoryConfirm] = useState(false);

      const [addCategory, setAddCategory] = useState(false);
      const [editCategory, setEditCategory] = useState(false);
      const [addSubCategory, setAddSubCategory] = useState(false)
  
  
      
    // Modal Show Active Category
    const showActiveCategory = (e) => {
      e.preventDefault()
      setActiveCategory(true)
    }
    const onConfirmActive =() =>{
        setActiveCategory(false)
        setActiveCategoryConfirm(true)
    }
  
    // Modal InActive Category
    const showInActiveCategory = (e) => {
    e.preventDefault()
    setInActiveCategory(true)
    }
    const onConfirmInactive =() =>{
        setInActiveCategory(false)
        setInActiveCategoryConfirm(true)
    }
  
    // Modal Close Action
    const hideModal = () => {
        setInActiveCategory(false)
        setInActiveCategoryConfirm(false)
        setActiveCategory(false)
        setActiveCategoryConfirm(false)
        setAddCategory(false);
        setEditCategory(false)
        setAddSubCategory(false)
    }

    // Add Category Modal
    const showAddCategory =() =>{
        setAddCategory(true);
    }

    const fromSubmit = () =>{
        setAddCategory(false);
        setEditCategory(false);
    }

    const showEditCategory = () => {
        setEditCategory(true)
    }

     // Add Sub Category Modal
    const showAddSubCategory =() =>{
        setAddSubCategory(true);
    }


  return (
    <>
    <Layout>
        <section class="category-page">
            <div className="page-title mb-0">
                <div className="row">
                    <div className="col-12 col-sm-12 mb-3 d-lg-flex align-md-items-center">
                        <h2 className="align-self-center">Categories</h2>
                        <div className="ms-auto align-self-center mt-3 mt-lg-0">
                            <Button type="buttom" onClick={showAddSubCategory} variant="primary" className="me-3">Add Sub Categories</Button>
                            <Button onClick={showAddCategory} variant="primary" className="me-3">Add Categories</Button>
                        </div>
                    </div>
                </div>
            </div>
            <CustomTables
                tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
                >
                {tableData.map((item) => (
                <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.catName}</td>
                    <td>{item.registered}</td>
                    <td>
                    <span className={`status-tag ${item.status ? 'green-tag' : 'red-tag'}`}>
                        {item.status ? 'Active' :  'Inactive'}
                    </span>
                    </td>
                    <td>
                    {item.action}
                    <Dropdown>
                        <Dropdown.Toggle variant="" id="dropdown-basic">
                            <FontAwesomeIcon icon={faEllipsisV} />
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                            <Dropdown.Item as={Link} to={`/categories/category-details/${item.id}`}><FontAwesomeIcon icon={faEye} />view</Dropdown.Item>
                            {item.status ?
                                <Dropdown.Item as={Link} onClick={showInActiveCategory}><FontAwesomeIcon icon={faBan} />Mark as Inactive</Dropdown.Item> :           
                                <Dropdown.Item as={Link} onClick={showActiveCategory}><FontAwesomeIcon icon={faCheck} />Mark as Active</Dropdown.Item>
                            }
                            <Dropdown.Item onClick={showEditCategory}><FontAwesomeIcon icon={faPencil} />Edit</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                    </td>
                </tr>
                ))}
            </CustomTables> 
        </section>
    </Layout>
    {/* Student Active Modal  */}    
    <CustomModal
            show={activeCategory}
            onHide={hideModal}  
            onConfirm={onConfirmActive}        

            title="Active"
            text='Are you sure you mark Category as active?'
        />
        <CustomModal
            show={activeCategoryConfirm}
            onHide={hideModal}  
            onSuccessAction={hideModal}

            title="Active"
            text='Category has been marked as active'
            success
        />

        {/* Stdent InActive Modal  */}
        <CustomModal
            show={inActiveCategory}
            onHide={hideModal}
            onConfirm={onConfirmInactive}

            title="Inactive"
            text='Are you sure you mark Category as Inactive?'
        />
        <CustomModal
            show={inActiveCategoryConfirm}
            onHide={hideModal}  
            onSuccessAction={hideModal}

            title="Inactive"
            text='Category has been marked as inactive'
            success
        />

        {/* Add Category */}
        <FormCustomModal
            title="Add Category"
            show={addCategory}
            onHide={hideModal}
            >
          <h3 className="modal-title text-center mb-2 fw-medium position-relative">Add Category</h3>
            <Form>

            <div className="popup-form">
                <InputField
                id="catName"
                labelText="Category Name"
                placeholder="Enter name"
                type="text"
                required
                />
                <div className="mt-3">
                    <DropDown
                    labelText="Sub Category Name"
                    selOpts={selCat}
                    />
                </div>
                <div className="text-end my-3 fw-bold">+ Add more</div>
                <div className="text-center">
                    <Button type="button" variant="primary" className="mt-2" onClick={fromSubmit}>Submit</Button>
                </div>
            </div>
            </Form>
        </FormCustomModal>


         {/* Edit Category */}
         <FormCustomModal
            title="Edit Category"
            show={editCategory}
            onHide={hideModal}
            >
          <h3 className="modal-title text-center mb-2 fw-medium position-relative">Edit Category</h3>
            <Form>

            <div className="popup-form">
                <InputField
                id="catName"
                labelText="Category Name"
                placeholder="Enter name"
                type="text"
                required
                />
                <div className="mt-3">
                    <DropDown
                    labelText="Sub Category Name"
                    selOpts={selCat}
                    />
                    
                </div>
                <div className="text-end my-3 fw-bold">+ Add more</div>
                <div className="text-center">
                    <Button type="button" variant="primary" className="mt-2" onClick={fromSubmit}>Submit</Button>
                </div>
            </div>
            </Form>
        </FormCustomModal>

          {/* Add Sub Category */}
          <FormCustomModal
            title="Add Category"
            show={addSubCategory}
            onHide={hideModal}
            >
          <h3 className="modal-title text-center mb-2 fw-medium position-relative">Add Sub Category</h3>
            <Form>

            <div className="popup-form">
                <InputField
                id="catName"
                labelText="Category Name"
                placeholder="Enter name"
                type="text"
                required
                />
                <div className="mt-3">
                    <DropDown
                    labelText="Sub Category Name"
                    selOpts={selCat}
                    />
                </div>
                <div className="text-end my-3 fw-bold">+ Add more</div>
                <div className="text-center">
                    <Button type="button" variant="primary" className="mt-2" onClick={fromSubmit}>Submit</Button>
                </div>
            </div>
            </Form>
        </FormCustomModal>
        
    </>
  );
};

export default Categories;
