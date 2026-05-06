// import React from "react";
// import Breadcrumbs from "../../components/Common/Breadcrumb";
// import { useLocation, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { useDispatch } from "react-redux";
// import { API_WEB_URLS } from "../../constants/constAPI";
// import {
//   Fn_FillListData,
//   Fn_GetReport,
//   Fn_AddEditData,
// } from "../../store/Functions";
// import {
//   Modal,
//   ModalHeader,
//   ModalBody,
//   ModalFooter,
//   Button,
//   Input,
//   Row,
//   Col,
//   Label,
// } from "reactstrap";
// import "bootstrap/dist/css/bootstrap.min.css";
// import NewTable from "./NewTable";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faArrowRight } from "@fortawesome/free-solid-svg-icons";



// const AttendenceFillExcel = ({ headerState }) => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const [modal1, setModal1] = useState(false);
//   const [modal, setModal] = useState(false);
//   const [selectedRows, setSelectedRows] = useState([]);
//   const toggleWorker = () => setModal1(!modal1);
//   const [tenderArray, setTenderArray] = useState([]);
//   const [state, setState] = useState({
//     id: 0,
//     Month: "",
//     Year: "",
//     F_AttMasterH: "",
//     LDate: "",
//     YearArray: [],
//     MonthArray: [],
//     FillArray: [],
//     formData: {},
//     WorkerDetails: [],
//     isProgress: true,
//   });
   
//   const API_URL_GET = `${API_WEB_URLS.GetAttExcel}/0/token`;
//   const API_URL_GET1 = `${API_WEB_URLS.GetAttModal}/0/token`;
//   const API_URL2 = API_WEB_URLS.MASTER + "/0/token/TenderUserLogLabourMaster";
//   const API_URL1 = API_WEB_URLS.MASTER + "/0/token/YearMaster";
//   const API_URL3 = API_WEB_URLS.MASTER + "/0/token/MonthMaster";
//   const API_URL_Update = `${API_WEB_URLS.NewLabourUpdate}/0/token`;
//   const API_URL_Edit = `${API_WEB_URLS.UpdateLock}/0/token`;

//   useEffect(() => {
//     Fn_FillListData(dispatch, setState, "YearArray", `${API_URL1}/Id/0`);
//     Fn_FillListData(dispatch, setState, "MonthArray", API_URL3 + "/Id/0");
//   }, [dispatch]);

//   console.log('F_AttMasterH',  tenderArray?.[0]?.F_AttMasterH || 'No Data Available');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setState((prevState) => ({
//       ...prevState,
//       [name]: value,
//     }));

//     if (name === "Year") {
//       let vformData = new FormData();
//       vformData.append("Year", value);
//       vformData.append("F_FirmMaster", headerState.F_FirmMaster);
//       vformData.append("F_PartnerMaster", headerState.F_PartnerMaster);
//       vformData.append("F_PostMaster", 34);
//       // vformData.append("F_FirmMaster",  15 );
//       // vformData.append("F_PartnerMaster",  18 );
//       vformData.append("Month", state.Month);

//       Fn_GetReport(
//         dispatch,
//         setTenderArray,
//         "tenderData",
//         API_URL_GET,
//         { arguList: { id: 0, formData: vformData } },
//         true
//       );
//     }
//   };

//   const handleRowSelection = (index) => {
//     setSelectedRows((prev) =>
//       prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
//     );
//   };

//   const handleWorker = (row) => {
//     toggleWorker();
//     Fn_FillListData(
//       dispatch,
//       setState,
//       "WorkerDetails",
//       API_URL2 + "/Id/" + row.Id
//     );
//   };
 
//   const handleLock = (row) => {
//     const obj = JSON.parse(localStorage.getItem("YesBank"));
//     let vformData = new FormData();
    
//     const updatedIsLock = row.IsLock ? 0 : 1;
  
//     vformData.append("IsLock", updatedIsLock);
//     vformData.append("UserId", obj.Id);
//     vformData.append("Id", row.Id);

//     console.log("Toggling IsLock for:", row.Id, "Current Value:", row.IsLock);
  
//     // Optimistically update UI before sending request
//     setTenderArray((prevArray) =>
//       prevArray.map((item) =>
//         item.Id === row.Id ? { ...item, IsLock: updatedIsLock } : item
//       )
//     );
  
//     // Send API request
//     Fn_AddEditData(
//       dispatch,
//       setTenderArray,
//       { arguList: { id: 1, formData: vformData } },
//       API_URL_Edit,
//       true,
//       "tenderArray",
//       navigate,
//       "#"
//     );
//   };
   
//   const getCommaSeparatedIds = () =>
//     selectedRows
//       .map((index) => tenderArray[index]?.Id)
//       .filter(Boolean)
//       .join(",");

//   const handlebtn1 = async () => {
//     if (selectedRows.length === 0) {
//       alert("Please select the row");
//       return; // Stop execution if no rows are selected
//     }

//     const IdsString = getCommaSeparatedIds();
//     console.log(IdsString);
//     const obj = JSON.parse(localStorage.getItem("YesBank"));
//     let formData = new FormData();
//     formData.append("Ids", IdsString);
//     formData.append("F_PostMasterTo", 64);
//     formData.append("PaymentDemand", true);
//     formData.append("UserId", obj.Id);

//     await Fn_AddEditData(
//       dispatch,
//       setState,
//       { arguList: { Id: 1, formData: formData } },
//       API_URL_Update,
//       true,
//       "tenderArray",
//       navigate,
//       "#"
//     );
//     window.location.reload();
//   };

//   return (
//     <div className="page-content">
//       <div style={{ marginTop: "-50px" }}>
//         <Breadcrumbs
//           title="VIEW LABOUR ATTENDENCE REPORT"
//           breadcrumbItem="VIEW LABOUR ATTENDENCE REPORT"
//         />

//         <div
//           style={{
//             paddingRight: "300px",
//             paddingLeft: "300px",
//             paddingBottom: "10px",
//             backgroundColor: "#c3e6cb",
//             marginBottom: "-5px",
//           }}
//         >
//           <Row>
//             <Col>
//               <Label for="SelectMonth">Month</Label>
//               <Input
//                 type="select"
//                 id="SelectMonth"
//                 name="Month"
//                 value={state.Month}
//                 onChange={(e) => handleChange(e)}
//               >
//                 <option value="">Select</option>
//                 {state.MonthArray &&
//                   state.MonthArray.length > 0 &&
//                   state.MonthArray.map((data, i) => (
//                     <option key={data.Id} value={data.Id}>
//                       {data.Name}
//                     </option>
//                   ))}
//               </Input>
//             </Col>

//             <Col>
//               <Label for="SelectYear">Year</Label>
//               <Input
//                 type="select"
//                 id="SelectYear"
//                 name="Year"
//                 value={state.Year}
//                 onChange={(e) => handleChange(e)}
//               >
//                 <option value="">Select</option>
//                 {state.YearArray &&
//                   state.YearArray.length > 0 &&
//                   state.YearArray.map((data, i) => (
//                     <option key={data.Id} value={data.Name}>
//                       {data.Name}
//                     </option>
//                   ))}
//               </Input>
//             </Col>
//           </Row>
//         </div>

//         <div style={{ overflowX: "auto" }}>
//           <NewTable
//             data={tenderArray}
//             handleWorker={handleWorker}
//             handleRowSelection={handleRowSelection}
//             handleLock = {handleLock}
//           />
//         </div>

//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: "18vh",
//           }}
//         >
//           <span style={{ marginRight: "20px" }}>
//             <Button
//               style={{ backgroundColor: "#FFD700", border: "none" }}
//               className="d-flex align-items-center mt-2"
//               onClick={handlebtn1}
//             >
//               <span>SEND TO DEMAND VERIFY ONLY</span>
//               <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
//             </Button>
//           </span>
//         </div>

//         <Modal isOpen={modal1} toggle={toggleWorker} size="lg">
//           <ModalHeader toggle={toggleWorker} className="bg-primary text-white">
//             <i className="fas fa-users me-2"></i>Work Description By Work Holder
//           </ModalHeader>
//           <ModalBody className="p-4">
//             {state.WorkerDetails.length > 0 ? (
//               <div className="table-responsive">
//                 <table className="table table-bordered table-hover">
//                   <thead>
//                     <tr>
//                       <th className="text-center bg-light">Worker</th>
//                       <th className="text-center bg-light">From Position</th>
//                       <th className="text-center bg-light">To Position</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {state.WorkerDetails.map((worker) => (
//                       <tr key={worker.Id}>
//                         <td>{worker.Worker}</td>
//                         <td>{worker.FromPost}</td>
//                         <td>{worker.ToPost}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             ) : (
//               <div className="text-center p-4">
//                 <i className="fas fa-info-circle text-muted me-2"></i>
//                 <span className="text-muted">No Data Available</span>
//               </div>
//             )}
//           </ModalBody>
//           <ModalFooter>
//             <Button color="secondary" onClick={toggleWorker}>
//               <i className="fas fa-times me-1"></i>Close
//             </Button>
//           </ModalFooter>
//         </Modal>
//       </div>
//     </div>
//   );
// };
// export default AttendenceFillExcel;
