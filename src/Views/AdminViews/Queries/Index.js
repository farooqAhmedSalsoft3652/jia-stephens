import {React, useState, useEffect} from "react";
import { Link, useParams } from "react-router-dom";
import { Dropdown } from "react-bootstrap";
import CustomTables from "../../../Components/Table/CustomTables";
import { queriesData } from "./Data/data";
import Layout from '../../../Layouts/AdminLayout/Layout'

import './index.css'



const Queries = (props) => { 
  const {userId} = useParams() 

    const [tableData, setData] = useState([]);
  
    useEffect(() => {
      setData(queriesData);
    }, []);
    
    const tableHeader = [
      "Id",
      "Name",
      "Email",
      "User Type",
      "Date Posted",
      "Action",
  ];
  return (
    <>
    <Layout>
      <section className="queries-page">
        <div className="page-title mb-0">
            <div className="row">
                <div className="col-12 col-sm-12 mb-3">
                    <h2 className="">Queries</h2>
                </div>
            </div>
        </div>
        <CustomTables
              tableTitles={tableHeader} dateFilter={true} showEntries={true} selectStatus={true} 
              >
            {tableData.map((item, index) => (
            <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.userType}</td>
                <td>{item.date}</td>
                <td><Link to={`/queries/query-details/${item.id}`}>View</Link></td>
            </tr>
            ))}
        </CustomTables>
      </section>
    </Layout>
    </>
  );
};

export default Queries;
