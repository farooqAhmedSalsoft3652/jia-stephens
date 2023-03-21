import {React, useState, useEffect} from "react";
import { Link } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import CustomTables from "../../../Components/Table/CustomTables";
import Layout from '../../../Layouts/AdminLayout/Layout'
import { paymentData } from "./Data/data";
import './index.css'

const Payments = (props) => { 
    const [tableData, setData] = useState([]);
  
    useEffect(() => {
      setData(paymentData);
    }, []);
    
    const tableHeader = [
      "S.No.",
      "Course Title",
      "Parent Name",
      "Tutor Name",
      "Purchased On",
      "Amount",
  ];
  return (
    <>
    <Layout>
      <section className="payment-page">
        <div className="page-title mb-0">
            <div className="row">
                <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center">
                    <h2 className="">Payments</h2>
                    <div className="ms-auto">
                        <Button as={Link} to="#/" variant="primary" className="">Export Data</Button>
                        {/* <Link to="/test.com">test</Link> */}
                    </div>
                </div>
            </div>
        </div>

        <CustomTables
              tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
              >
            {tableData.map((item, index) => (
            <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.courseTitle}</td>
                <td>{item.parentName}</td>
                <td>{item.tutorName}</td>
                <td>{item.purchasedOn}</td>
                <td>{item.amount}</td>
            </tr>
            ))}
        </CustomTables>
      </section>
    </Layout>
    </>
  );
};

export default Payments;
