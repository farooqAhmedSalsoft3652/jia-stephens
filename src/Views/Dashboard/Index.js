import React from "react"
import { images } from "../../Assets/Index";
import { CChart } from '@coreui/react-chartjs'
import { Chart } from "react-google-charts";
import { CustomDropDown, DropDown } from "../../Components/TextInputs/InputField";

import './style.css';

export const data = [
  ["Students", "Courses Purchased"],
  ["Students", 70],
  ["Courses Purchased", 30],
  ["Courses Purchased", 10],


];

export const options = {
  title: "",
  sliceVisibilityThreshold: 0.2, // 20%,

  slices: {
    0: { color: '#01CC9B' },
    1: { color: '#14A0C0' },
    2: { color: '#ff0000' }
  }
};

const analytics = [
  {
    id: '1',
    title: "Total Students",
    icon: images.iconUser,
    viewsCount: "22",
  },
  {
    id: '2',
    title: "Total Courses",
    icon: images.iconCourseLg,
    viewsCount: "22",
  },
  {
    id: '2',
    title: "Revenue",
    icon: images.iconUser,
    viewsCount: "313",
  },
];

export const selYearsOpts = [
  {value:"Year", label: "Yaear"},
  {value:"2022", label: "2022"},
  {value:"2021", label: "2021"},
  {value:"2020", label: "2020"},
  {value:"2019", label: "2019"},
  {value:"2018", label: "2018"},
  {value:"2017", label: "2017"},
  {value:"2016", label: "2016"},
  {value:"2015", label: "2015"},
  {value:"2014", label: "2014"},
  {value:"2013", label: "2013"},
  {value:"2012", label: "2012"},
  {value:"2011", label: "2011"},
  {value:"2010", label: "2010"},
]

const Index = (children) => {
  return (
    <>
      <section className="dashboard-page">
        <div className="page-title mb-0">
            <div className="row">
                <div className="col-12 col-sm-12 mb-3">
                    <h2 className="text-uppercase">Dashboard</h2>
                </div>
            </div>
        </div>
        <div className="card-dashboard mt-2 mt-md-3 mb-0 mb-md-3">
          <div className="row">
            {
              analytics.map((item) => {
                return(
                  <div className="col-12 col-md-6 col-lg-6 col-xl-4 mb-2 d-flex" key={item.id}>
                      <div className="card border-0">
                          <div className="card-body">
                              <div className="media align-items-center d-flex w-100">
                                  <div className="align-self-center flex-shrink-1 me-4">
                                      <img src={item.icon} alt="" />
                                  </div>
                                  <div className="media-body text-left flex-grow-1">
                                      <h3 className="fw-medium mb-1">{item.viewsCount}</h3>
                                      <h4 className="fw-regular">{item.title}</h4>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
                )
              })
            }
          </div>
        </div>
        <div className="card d-block card-chart border-0 mb-0 mt-3 mt-lg-4 align-items-center">
          <div className="card-header d-block d-sm-flex justify-content-between bg-transparent border-0 p-0 ">
              <h3 className="fw-bold mb-0 align-self-center">Performance</h3>

              <CustomDropDown name="">
                <option value="">test</option>
              </CustomDropDown>
              

              <div className="select-wrapper d-block d-sm-inline-block mt-1 mt-sm-0">
                <DropDown selOpts={selYearsOpts} />
              </div>
          </div>
          <div className="card-body px-0 pt-2 pb-0">
            <div className="row">
              <div className="col-lg-8">
                <div className="chartbox position-relative text-center">
                  <div className="chart-text rotate">
                    <h4 className="fw-regular">Collective Users</h4>
                  </div>
                  <CChart
                    type="line"
                    height = "90"
                    options={{
                      scales: {
                        y: {
                            suggestedMin: 0,
                            suggestedMax: 40
                        }
                      }
                    }}
                    data={{
                      labels: ["2010", "2011", "2012", "2013", "2014"],
                      tension: "0.5",
                      datasets: [
                        {
                          label: "My First dataset",
                          fill: true,
                          backgroundColor: "rgba(234, 238, 255, 0.56)",
                          borderColor: "#1F1F4F",
                          pointBackgroundColor: "#1F1F4F",
                          pointBorderColor: "#fff",
                          borderWidth: 1,
                          data: [35, 30, 35, 30, 35],
                          tension: 0.5
                        },
                        {
                          label: "My Second dataset",
                          backgroundColor: "rgba(151, 187, 205, 0.2)",
                          borderColor: "#AFDCE7",
                          pointBackgroundColor: "#AFDCE7",
                          borderWidth: 1,
                          pointBorderColor: "#fff",
                          data: [30, 35, 30, 35, 30],
                          tension: 0.5
                        },
                      ],
                    }}
                    />
                </div>
              </div>
              <div className="col-lg-4">
                <div className="chartbox">
                  <div className="card-header d-block d-sm-flex justify-content-end bg-transparent border-0 p-0 ">
                      <div className="select-wrapper d-block d-sm-inline-block mt-1 mt-sm-0">
                          <select name="" id="" className="form-control">
                              <option value="">Month</option>
                              <option value="">1 Month</option>
                              <option value="">2 Month</option>
                              <option value="">3 Month</option>
                          </select>
                      </div>
                  </div>
                  <div className="chart-text text-center">
                    <h4 className="fw-regular">Students</h4>
                  </div>
                    <Chart
                      chartType="PieChart"
                      data={data}
                      options={options}
                      width={"100%"}
                      height={"195px"}
                    />
                  <div className="chart-text text-center">
                    <h4 className="fw-regular">Courses Purchased</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card-body px-0 pt-2 pb-0 mt-4">
            <div className="row">
              <div className="col-lg-12">
                <div className="chartbox position-relative text-center">
                  <div className="chart-text rotate">
                    <h4 className="fw-regular">Course Completed</h4>
                  </div>
                  <CChart
                    type="line"
                    height = "90"
                    options={{
                      scales: {
                        y: {
                            suggestedMin: 0,
                            suggestedMax: 40
                        }
                      }
                    }}
                    data={{
                      labels: ["Jan", "Feb", "Mar", "Apr", "May"],
                      tension: "0.5",
                      datasets: [
                        {
                          label: "Month",
                          fill: true,
                          backgroundColor: "rgba(234, 238, 255, 0.56)",
                          borderColor: "#1F1F4F",
                          pointBackgroundColor: "#1F1F4F",
                          pointBorderColor: "#fff",
                          borderWidth: 1,
                          data: [35, 30, 35, 30, 35],
                          tension: 0.5
                        },
                        {
                          label: "Collection User",
                          backgroundColor: "#01CC9B",
                          borderColor: "#01CC9B",
                          pointBackgroundColor: "#01CC9B",
                          borderWidth: 1,
                          pointBorderColor: "#fff",
                          data: [30, 35, 30, 35, 30],
                          tension: 0.5
                        },
                      ],
                    }}
                    />
                    <div className="chart-text">
                    <h4 className="fw-regular mb-0 mt-2">Months</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
} 
export default Index;