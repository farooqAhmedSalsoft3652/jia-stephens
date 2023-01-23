import React from "react";
import { Link } from "react-router-dom";

function CustomTables(props) {
  return (
    <div>
      <div className="main-tabble py-3 table-responsive mx-n2">
        <table className="table table-borderless dataTable px-2">
          <thead>
            <tr>
              {props.tableTitles.map((userTitles) => (
                <th>{userTitles}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {props.tableItems.map((tItems) => (
              <tr>
                {tItems.id ? <td>{tItems.id}</td> : ""}
                {tItems.firstName ? <td>{tItems.firstName}</td> : ""}
                {tItems.lastName ? <td>{tItems.lastName}</td> : ""}
                {tItems.email ? <td>{tItems.email}</td> : ""}
                {tItems.date ? <td>{tItems.date}</td> : ""}
                {tItems.status ? (
                  tItems.status == "Active" ? (
                    <td>
                      <span className="green-tag">{tItems.status}</span>
                    </td>
                  ) : (
                    <td>
                      <span className="red-tag">{tItems.status}</span>
                    </td>
                  )
                ) : (
                  ""
                )}
                {tItems.action ? props.dataDropdown :""}
                {tItems.abc ? <td>{tItems.abc}</td> : ""}
                {tItems.afsdfa ? <td>{tItems.afsdfa}</td> : ""}
                {tItems.asdga ? <td>{tItems.id}</td> : ""}
                {tItems.adsf ? <td>{tItems.id}</td> : ""}
                {tItems.asfsa ? <td>{tItems.id}</td> : ""}
                {tItems.asd ? <td>{tItems.id}</td> : ""}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CustomTables;
