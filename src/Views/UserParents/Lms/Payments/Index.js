import {React, useState, useEffect} from "react";
import { Link } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import CustomTables from "../../../../Components/Table/CustomTables";
import LayoutSidebar from '../../../../Layouts/UserLayout/LayoutSidebar'
import { paymentData } from "./Data/data";
import './index.css'

const LmsPayments = (props) => { 
    const [tableData, setData] = useState([]);
  
    useEffect(() => {
      setData(paymentData);
    }, []);
    
    const tableHeader = [
      "S.No.",
      "Course Title",
      "Purchased On",
      "Total Amount",
      "Action",
  ];
  return (
    <>
    <LayoutSidebar>
      <section className="payment-page">
        <div className="page-title mb-0">
            <div className="row">
                <div className="col-12 col-sm-12 mb-3 d-md-flex align-md-items-center">
                    <h2 className="">Payments</h2>
                    <div className="ms-auto d-flex align-items-center">
                      <h6 className="me-2 mb-0">Overall Payments: $12,000</h6>
                        <Button as={Link} to="#/" variant="primary" className="">Export Data</Button>
                        {/* <Link to="/test.com">test</Link> */}
                    </div>
                </div>
            </div>
        </div>

        <CustomTables
              tableTitles={tableHeader} dateFilter={true} showEntries={true} 
              >
            {tableData.map((item, index) => (
            <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.courseTitle}</td>
                <td>{item.tutorName}</td>
                <td>{item.purchasedOn}</td>
                <td><Link to="#/" className="text-decoration-underline">View</Link></td>
            </tr>
            ))}
        </CustomTables>
      </section>
    </LayoutSidebar>
    </>
  );
};

export default LmsPayments;
