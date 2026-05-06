import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import New_Table from "../New Tender/New_Table";
import { API_WEB_URLS } from "../../constants/constAPI";
import {  useNavigate } from "react-router-dom";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import { useDispatch } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
} from "reactstrap";
import 'bootstrap/dist/css/bootstrap.min.css';
 

const TenderRun = (props) => {   
  const navigate = useNavigate();
   
    const [selectedRows, setSelectedRows] = useState([]);
    const [modal1, setModal1] = useState(false);
    const [tenderArray, setTenderArray] = useState([]);
    const toggleWorker = () => setModal1(!modal1);
    const [modaladd, setModaladd] = useState(false);
    const dispatch = useDispatch(); 
    const [loading, setLoading] = useState(false);
    const [state, setState] = useState({
      id: 0, 
      FileNo: [],
      FormNoArray: [],
      CategoryArray: [],
      StaffArray: [],
      FillArray: [],
      WorkerDetails:[],
      F_WorkTypeMaster: [],
      F_TenderDepartment: [],
      F_CityMaster:[],
      F_PostMaster: 33,
      formData: {},
      isProgress: true,
      });
    
      const [newRow, setNewRow] = useState({
          Id: 1,
          FileNo: "",
          FormNo: "",
          WorkStatus: "",
          F_FirmMaster: "",
          F_PartnerMaster: "",
          TenderValue: "",
          TenderStartDate: "",
          TenderEndDate: "",
          F_WorkTypeMaster: " ",
          F_TenderDepartment: "",
          F_CityMaster:  "",
          DeptGSTNo: "",
          MonthlyBill: "",
          TotalDeposit: "",
          setTimer: "",
          F_OnlineOfflineGEM: "",
          Deposit1Emd: "",
          Deposit2: "", 
          WorkOrderScan: "",
          AgreementCopyScan: "",
          ExperienceCopyScan: "",
          F_Category: "",
          SupervisorName: "",
        SupervisorMobileNo: "",
        BillOfficerName: "",
        BillOfficerMobileNo: "",
        FieldOfficerName: "",
        FieldOfficerMobNo: "",
        TenderOfficerName: "",
        TenderOfficerMobileNo: "",
        BOQCopyScan: "",
        SecurityDepositScan: "" ,
         
      });

      const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
      const API_URL10 = API_WEB_URLS.MASTER + "/0/token/TenderRunMaster";
      const API_URL_SAVE = `${API_WEB_URLS.UpdateTenderRunMaster}/0/token`;
      const API_URL_Move = `${API_WEB_URLS.MoveTenderFileRunToHold_1}/0/token`;
    const API_URL2 = API_WEB_URLS.MASTER + "/0/token/WorkStartedMaster";
    const API_URL1 = API_WEB_URLS.MASTER + "/0/token/NewTender_FormNo";
      
    const API_URL_Update = `${API_WEB_URLS.NewTenderUpdate}/0/token`; 
    
     
    useEffect(() => {
      Fn_FillListData(
        dispatch,
        setTenderArray,
        "gridData",
        `${API_URL10}/Id/${33}`
      );

      Fn_FillListData(dispatch, setState, "FormNoArray", `${API_URL1}/Id/0`);  
    }, []);

    // Call API_URL_Move after tenderArray is loaded
    useEffect(() => {
      if (tenderArray && tenderArray.length > 0) {
        // Get the first row's data
        const firstRow = tenderArray[0];
        const formData = new FormData();
        formData.append("F_PostMaster", 33);
        formData.append("Id", firstRow.Id);
       // formData.append("setTimer", firstRow.TIMER);
        
        Fn_AddEditData(
          dispatch,
          setTenderArray,
          { arguList: { id: 1, formData } },
          API_URL_Move,
          true,
          "NewTender",
          navigate,
          "#"
        );
      }
    }, [tenderArray]); // This will run when tenderArray is loaded

    useEffect(() => {
      // Check if tenderArray is an array before filtering
      if (Array.isArray(tenderArray)) {
        // Find rows where timer is 0
        const rowsWithZeroTimer = tenderArray.filter(row => row.setTimer === 0);
        
        if (rowsWithZeroTimer.length > 0) {
          // Process each row with zero timer
          rowsWithZeroTimer.forEach(row => {
            const formData = new FormData();
            formData.append("F_PostMaster", 33);
            formData.append("Id", row.Id);
            formData.append("setTimer", row.setTimer);
            
            Fn_AddEditData(
              dispatch,
              setTenderArray,
              { arguList: { id: row.Id, formData } },
              API_URL_Move,
              true,
              "NewTender",
              navigate,
              "#"
            );
          });
        }
      }
    }, [tenderArray, dispatch]);  
 
      
      // const handleFileInputChange = (e) => {
      //   const { name, files } = e.target;   
      //   setNewRow((prevRow) => ({
      //       ...prevRow,
      //       [name]: files[0],  
      //   }));
      // };

      // const getCommaSeparatedIds = () =>
      //   selectedRows
      //     .map((index) => tenderArray[index]?.Id)
      //     .filter(Boolean)
      //     .join(",");
    
           

          // const handlebtn1 = async () => {
          //   if (selectedRows.length === 0) {
          //     alert("Please select the row");
          //     return; // Stop execution if no rows are selected
          // }

          //   const IdsString = getCommaSeparatedIds();
          //   console.log(IdsString);
          //   const obj = JSON.parse(localStorage.getItem("YesBank"));
          //   let formData = new FormData();
          //   formData.append("Ids", IdsString);
          //   formData.append("F_PostMasterTo",  34);
          //   formData.append("UserId",  obj.Id);
          //   formData.append("WorkStatus",  false);
            
          //   await Fn_AddEditData(
          //     dispatch,
          //     setState,
          //     { arguList: { id: 0, formData: formData } },
          //     API_URL_Update,
          //     true,
          //     'tenderData',
          //     navigate,
          //     "#"
          //   );
          //   window.location.reload();
          // };
         
          const toggleAdd = async (row) => {
            console.log("row", row);
            setLoading(true);
            try {
              await Fn_FillListData(
                dispatch,
                setState,
                "FillArray",
                API_URL2 + "/Id/" + row.Id
              );
              await Fn_FillListData(
                dispatch,
                setState,
                "FormNoArray",
                API_URL1 + "/Id/0"
              );
              setState((prevState) => ({
                ...prevState,
                id: row.Id,
              }));
              setModaladd(!modaladd);
            } catch (error) {
              console.error("Error fetching data:", error);
            } finally {
              setLoading(false);
            }
            
          };
        
          const handleCloseModal = () => {
            setModaladd(false);
          };
        
          const styles = {
            modalBody: {
              borderCollapse: "collapse",
              width: "auto",
              padding: "8px",
            },
        
            header: {
              border: "1px solid black",
              padding: "8px",
              backgroundColor: "#f8d7da",
            },
            cell: {
              border: "1px solid black",
              padding: "8px",
              // backgroundColor: "#f8d7da",
            },
          };
       
       
      //   const handleFormSubmit = async () => {
      //     const obj = JSON.parse(localStorage.getItem("YesBank"));
      //     const formData = new FormData();
      //     formData.append("Deposit2", newRow.Deposit2 || 0);
      //     formData.append("FormNo", state.FormNoArray[0].FormNo || '');
      //     formData.append("MonthlyBill", newRow.MonthlyBill|| 0);
      //     formData.append("TotalDeposit", (parseFloat(state.FillArray[0]?.EMDAmt || 0) + parseFloat(newRow.Deposit2 || 0)).toFixed(2));
      //     formData.append("UserId", obj?.Id);
      //     formData.append("setTimer", newRow.setTimer || '');
      //     formData.append("TenderStartDate", newRow.TenderStartDate);
      //     formData.append("TenderEndDate", newRow.TenderEndDate);
      //     formData.append("DeptGSTNo", newRow.DeptGSTNo);   
      //     if (newRow.AgreementCopyScan) {
      //       formData.append("AgreementCopyScan", newRow.AgreementCopyScan);
      //   }
      //   if (newRow.WorkOrderScan) {
      //       formData.append("WorkOrderScan", newRow.WorkOrderScan);
      //   }
      //   if (newRow.ExperienceCopyScan) {
      //       formData.append("ExperienceCopyScan", newRow.ExperienceCopyScan);
      //   }
      //   if (newRow.BOQCopyScan) {
      //       formData.append("BOQCopyScan", newRow.BOQCopyScan);
      //   }
      //   if (newRow.SecurityDepositScan) {
      //       formData.append("SecurityDepositScan", newRow.SecurityDepositScan);
      //   } 
      //     formData.append("F_Category", newRow.F_Category);  
      //     formData.append("SupervisorName", newRow.SupervisorName);  
      //     formData.append("SupervisorMobileNo", newRow.SupervisorMobileNo);  
      //     formData.append("BillOfficerName", newRow.BillOfficerName);  
      //     formData.append("BillOfficerMobileNo", newRow.BillOfficerMobileNo);  
      //     formData.append("FieldOfficerName", newRow.FieldOfficerName);  
      //     formData.append("FieldOfficerMobNo", newRow.FieldOfficerMobNo);  
      //     formData.append("TenderOfficerName", newRow.TenderOfficerName);  
      //     formData.append("TenderOfficerMobileNo", newRow.TenderOfficerMobileNo);  
              
      //     try {
      //         await Fn_AddEditData(
      //             dispatch,
      //             setState,
      //             { arguList: { id: state.id || 0, formData } },
      //             API_URL_SAVE,
      //             true,
      //             "NewTender",
      //             navigate,
      //             "#"
      //         );
              
      //         // Only close modal if save was successful
      //         setModaladd(false);
      
      //     } catch (error) {
      //         console.error("Error in form submission:", error);
      //         // Optionally show error message to user
      //     }
      // };

    const handleRowSelection = (index) => {
                setSelectedRows((prev) =>
                  prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
                );
    }
   
const handleWorker = (row) => {   
               toggleWorker();
               Fn_FillListData(dispatch, setState, "WorkerDetails", API_URL11 + "/Id/" + row.Id);
}   

// const handleInputChange = (e) => {
//   const { name, value } = e.target;
//    setNewRow({ ...newRow, [name]: value });
// };
   
 

return(
 <div style={{ marginTop: "20px" }}>
 <Breadcrumbs
  title="TENDER RUN"
  breadcrumbItem="TENDER RUN"
 />

   
                     <New_Table
                       data={tenderArray}
                       headerBgColor="#f8d7da"
                      
                       handleWorker = {handleWorker}
                       handleRowSelection={handleRowSelection}
                       toggleAdd={toggleAdd}
                      
                     />
  
                     
    {/* <div
    style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: '18vh'
     }}
   > 
    <span style={{ marginRight: "20px"  }}>
      <Button
        className="bg-primary d-flex align-items-center mt-2"
      
      >
        <span>BILL GENERATE & NEXT TO MONTH</span>
        <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
      </Button>

    
      <Button
         style={{ backgroundColor: '#3A7D44', border: "none", color: 'black' }}
       className="d-flex align-items-center mt-2"
         onClick={handlebtn1}  
      >
        <span>SEND TO HOLD - 1</span>
        <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
      </Button>
    </span>
    </div> */}

    {/* <Modal isOpen={modaladd} toggle={toggleAdd}>
          <ModalHeader toggle={toggleAdd} style={{ backgroundColor: "#C6EBC5", color: "white" }}
          >
            <i className="fas fa-users me-2"></i> VIEW RECORD DETAILS</ModalHeader>
          <ModalBody style={styles.modalBody}>
            <>
              <h3 style={styles.header}>
                <center>WORK STARTED FORM DETAILS</center>
              </h3>

              {state.FillArray.length > 0 && (
              <table style={styles.modalBody}>
                <thead>
                  <tr>
                  <th style={styles.header}>S.NO.</th>
                  <th style={styles.header}>PARTICULARS</th>
                    <th style={styles.header}>DETAILS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={styles.cell}>1</td>
                    <td style={styles.cell}>FILE NO.</td>
                    <td style={styles.cell}>{state.FillArray[0].FileNo}</td>
                  </tr>
                  <tr>
                  <td style={styles.cell}>2</td>
                  <td style={styles.cell}>WORK STARTED FORM NO.</td>
                    <td style={styles.cell}>{state.FormNoArray[0]?.FormNo || ''}</td>
                </tr>
                  <tr>
                    <td style={styles.cell}>3</td>
                    <td style={styles.cell}>TENDER WORK TYPE</td>
                    <td style={styles.cell}>{state.FillArray[0]?.['WORK TYPE'] || ''}</td>
                  </tr>
                <tr>
                  <td style={styles.cell}>4</td>
                    <td style={styles.cell}>DEPARTMENT</td>
                    <td style={styles.cell}>{state.FillArray[0]?.DEPARTMENT || ''}</td>
                </tr>
                <tr>
                  <td style={styles.cell}>5</td>
                  <td style={styles.cell}>LOCATION</td>
                    <td style={styles.cell}>{state.FillArray[0]?.LOCATION || ''}</td>
                </tr>
                  <tr>
                    <td style={styles.cell}>6</td>
                    <td style={styles.cell}>WORK STATUS</td>
                    <td style={styles.cell}>{state.FillArray[0]?.WorkStatus == 1 ? 'Run' : 'Run'}</td>
                  </tr>
                  <tr>
                    <td style={styles.cell}>7</td>
                    <td style={styles.cell}>FIRM NAME</td>
                    <td style={styles.cell}>{state.FillArray[0]?.['FIRM NAME'] || ''}</td>
                  </tr>
                  <tr>
                    <td style={styles.cell}>8</td>
                    <td style={styles.cell}>PARTNER NAME</td>
                    <td style={styles.cell}>{state.FillArray[0]?.['PARTNER NAME'] || ''}</td>
                  </tr>
                  <tr>
                    <td style={styles.cell}>9</td>
                    <td style={styles.cell}>TENDER VALUE</td>
                    <td style={styles.cell}>{state.FillArray[0]?.['TENDER VALUE'] || ''}</td>
                  </tr>
                  <tr>
                    <td style={styles.cell}>10</td>
                    <td style={styles.cell}>ONLINE/OFFLINE</td>
                    <td style={styles.cell}>{state.FillArray[0]?.['ONLINE/OFFLINE'] || ''}</td>
                  </tr>
                  <tr>
                    <td style={styles.cell}>11</td>
                    <td style={styles.cell}>EPROC/SPPP/GEM/OTHER</td>
                    <td style={styles.cell}>{state.FillArray[0]?.['EPROC/SPPP/GEM/OTHER'] || ''}</td>
                  </tr>
                  <tr>
                    <td style={styles.cell}>12</td>
            <td style={styles.cell}>SECURITY DEPOSIT1(EMD)</td>
                    <td style={styles.cell}>{state.FillArray[0]?.['EMD Amt'] || ''}</td>
                  </tr>


                  <tr>
                    <td style={styles.cell}>34</td>
                    <td style={styles.cell}>No. of Bills</td>
                    <td style={styles.cell}>
                      <Input
                        type="number"
                        name="NoOfBills"
                        value={state.FillArray[0]?.NoOfBills || ""}
                        disabled
                      />
                    </td>
                  </tr>

                </tbody>
              </table>
              )}
            </>
          </ModalBody>
          <ModalFooter>
            <Button color="secondary" onClick={toggleAdd}>
              Close
            </Button>
          </ModalFooter>
        </Modal> */}


<Modal size="lg" isOpen={modaladd} toggle={toggleAdd}>
        <ModalHeader
          toggle={toggleAdd}
          style={{ backgroundColor: "#C6EBC5", color: "white" }}
        >
          <i className="fas fa-users me-2"></i> VIEW RECORD DETAILS
        </ModalHeader>
        <ModalBody style={styles.modalBody}>
          <>
            <h3 style={styles.header}>
              <center>WORK STARTED FORM DETAILS</center>
            </h3>

            {loading ? (
              <div className="text-center p-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : state.FillArray.length > 0 ? (
              <table style={styles.modalBody}>
                <thead>
                  <th style={styles.header}>S.NO.</th>
                  <th style={styles.header}>PARTICULARS</th>
                  <th style={styles.header}>DETAILS</th>
                </thead>
                <tbody>
                  <tr>
                    <td style={styles.cell}>1</td>
                    <td style={styles.cell}>FILE NO.</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.FileNo || ""}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>2</td>
                    <td style={styles.cell}>WORK STARTED FORM NO.</td>

                    <td style={styles.cell}>
                      {" "}
                      {state.FormNoArray?.[0]?.FormNo || ""}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>3</td>
                    <td style={styles.cell}>TENDER WORK TYPE</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.["WORK TYPE"] || ""}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>4</td>
                    <td style={styles.cell}>DEPARTMENT</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.DEPARTMENT || ""}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>5</td>
                    <td style={styles.cell}>LOCATION</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.LOCATION || ""}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>6</td>
                    <td style={styles.cell}>WORK STATUS</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.WorkStatus == 1 ? "Run" : "Run"}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>7</td>
                    <td style={styles.cell}>FIRM NAME</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.["FIRM NAME"] || ""}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>8</td>
                    <td style={styles.cell}>PARTNER NAME</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.["PARTNER NAME"] || ""}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>9</td>
                    <td style={styles.cell}>TENDER VALUE</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.["TENDER VALUE"] || ""}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>10</td>
                    <td style={styles.cell}>ONLINE/OFFLINE</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.["ONLINE/OFFLINE"] || ""}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>11</td>
                    <td style={styles.cell}>EPROC/SPPP/GEM/OTHER</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.["EPROC/SPPP/GEM/OTHER"] || ""}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>12</td>
                    <td style={styles.cell}>SECURITY DEPOSIT1(EMD)</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.["EMD Amt"] || ""}
                    </td>
                  </tr>

                  <tr>
                    {" "}
                    <td style={styles.subheader}></td>
                    <td style={styles.subheader}>
                      <h6>
                        <center>MAIN MENU DATA SCAN</center>
                      </h6>
                    </td>{" "}
                    <td style={styles.subheader}></td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>20</td>
                    <td style={styles.cell}>SECURITY DEPOSIT COPY SCAN</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.SecurityDepositScan ? (
                        <div className="d-flex align-items-center">
                          <i className="fas fa-file-pdf text-danger me-2"></i>
                          <span>{state.FillArray[0].SecurityDepositScan}</span>
                        </div>
                      ) : (
                        <span className="text-muted">No file uploaded</span>
                      )}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>21</td>
                    <td style={styles.cell}>WorkOrderScan</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.WorkOrderScan ? (
                        <div className="d-flex align-items-center">
                          <i className="fas fa-file-pdf text-danger me-2"></i>
                          <span>{state.FillArray[0].WorkOrderScan}</span>
                        </div>
                      ) : (
                        <span className="text-muted">No file uploaded</span>
                      )}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>22</td>
                    <td style={styles.cell}>BOQ COPY SCAN</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.BOQCopyScan ? (
                        <div className="d-flex align-items-center">
                          <i className="fas fa-file-pdf text-danger me-2"></i>
                          <span>{state.FillArray[0].BOQCopyScan}</span>
                        </div>
                      ) : (
                        <span className="text-muted">No file uploaded</span>
                      )}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>23</td>
                    <td style={styles.cell}>AgreementCopyScan</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.AgreementCopyScan ? (
                        <div className="d-flex align-items-center">
                          <i className="fas fa-file-pdf text-danger me-2"></i>
                          <span>{state.FillArray[0].AgreementCopyScan}</span>
                        </div>
                      ) : (
                        <span className="text-muted">No file uploaded</span>
                      )}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>24</td>
                    <td style={styles.cell}>ExperienceCopyScan</td>
                    <td style={styles.cell}>
                      {state.FillArray[0]?.ExperienceCopyScan ? (
                        <div className="d-flex align-items-center">
                          <i className="fas fa-file-pdf text-danger me-2"></i>
                          <span>{state.FillArray[0].ExperienceCopyScan}</span>
                        </div>
                      ) : (
                        <span className="text-muted">No file uploaded</span>
                      )}
                    </td>
                  </tr>

                  <tr>
                    {" "}
                    <td style={styles.subheader}></td>
                    <td style={styles.subheader}>
                      <h6>
                        <center>GOVT. OFFICE DETAIL</center>
                      </h6>
                    </td>
                    <td style={styles.subheader}></td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>25</td>
                    <td style={styles.cell}>DEPARTMENT GST No.</td>
                    <td style={styles.cell}>
                      <Input
                        name="DeptGSTNo"
                        value={state.FillArray[0]?.DeptGSTNo || ""}
                        type="text"
                        disabled
                      />
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>26</td>
                    <td style={styles.cell}>DEPARTMENT CLERK NAME FOR BILL</td>
                    <td style={styles.cell}>
                      <Input
                        type="text"
                        name="BillOfficerName"
                        value={state.FillArray[0]?.BillOfficerName || ""}
                        disabled
                      />
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>27</td>
                    <td style={styles.cell}>
                      DEPARTMENT CLERK MOBILE NO. FOR BILL
                    </td>
                    <td style={styles.cell}>
                      <Input
                        type="number"
                        name="BillOfficerMobileNo"
                        value={state.FillArray[0]?.BillOfficerMobileNo || ""}
                        disabled
                      />
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>28</td>
                    <td style={styles.cell}>
                      DEPARTMENT CLERK NAME FOR TENDER
                    </td>
                    <td style={styles.cell}>
                      <Input
                        type="text"
                        name="FieldOfficerName"
                        value={state.FillArray[0]?.FieldOfficerName || ""}
                        disabled
                      />
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>29</td>
                    <td style={styles.cell}>
                      DEPARTMENT CLERK MOBILE NO. FOR TENDER
                    </td>
                    <td style={styles.cell}>
                      <Input
                        type="number"
                        name="FieldOfficerMobNo"
                        value={state.FillArray[0]?.FieldOfficerMobNo || ""}
                        disabled
                      />
                    </td>
                  </tr>

                  <tr>
                    {" "}
                    <td style={styles.subheader}></td>
                    <td style={styles.subheader}>
                      <h6>
                        <center>OUR OFFICE DETAIL</center>
                      </h6>
                    </td>
                    <td style={styles.subheader}></td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>30</td>
                    <td style={styles.cell}>SUPERVISOR NAME </td>
                    <td style={styles.cell}>
                      <Input
                        type="text"
                        name="SupervisorName"
                        value={state.FillArray[0]?.SupervisorName || ""}
                        disabled
                      />
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>31</td>
                    <td style={styles.cell}>SUPERVISOR MOBILE NO</td>
                    <td style={styles.cell}>
                      <Input
                        type="number"
                        name="SupervisorMobileNo"
                        value={state.FillArray[0]?.SupervisorMobileNo || ""}
                        disabled
                      />
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>32</td>
                    <td style={styles.cell}>OFFICE COMMANDO NAME</td>
                    <td style={styles.cell}>
                      <Input
                        type="text"
                        name="TenderOfficerName"
                        value={state.FillArray[0]?.TenderOfficerName || ""}
                        disabled
                      />
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>33</td>
                    <td style={styles.cell}>OFFICE COMMANDO MOB NO.</td>
                    <td style={styles.cell}>
                      <Input
                        type="number"
                        name="TenderOfficerMobileNo"
                        value={state.FillArray[0]?.TenderOfficerMobileNo || ""}
                        disabled
                      />
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>34</td>
                    <td style={styles.cell}>No. of Bills</td>
                    <td style={styles.cell}>
                      <Input
                        type="number"
                        name="NoOfBills"
                        value={state.FillArray[0]?.NoOfBills || ""}
                        disabled
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <div className="text-center p-4">
                <i className="fas fa-info-circle text-muted me-2"></i>
                <span className="text-muted">No Data Available</span>
              </div>
            )}
          </>
        </ModalBody>
        <ModalFooter>
        <Button color="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </ModalFooter>
      </Modal>

    <Modal isOpen={modal1} toggle={toggleWorker} size="lg">
                                       <ModalHeader
                                         toggle={toggleWorker}
                                         style={{ backgroundColor: "#C6EBC5", color: "white" }}
                                       >
                                         <i className="fas fa-users me-2"></i>Work Description By Work Holder
                                       </ModalHeader>
                                       <ModalBody className="p-4">
                                         {state.WorkerDetails.length > 0 ? (
                                           <div className="table-responsive">
                                             <table className="table table-bordered table-hover">
                                               <thead>
                                                 <tr>
                                                   <th style={{ backgroundColor: "#f8d7da" }}>Worker</th>
                                                   <th style={{ backgroundColor: "#f8d7da" }}>
                                                     From Position
                                                   </th>
                                                   <th style={{ backgroundColor: "#f8d7da" }}>
                                                     To Position
                                                   </th>
                                                 </tr>
                                               </thead>
                                               <tbody>
                                                 {state.WorkerDetails.map((worker) => (
                                                   <tr key={worker.Id}>
                                                     <td>{worker.Worker}</td>
                                                     <td>{worker.FromPost}</td>
                                                     <td>{worker.ToPost}</td>
                                                   </tr>
                                                 ))}
                                               </tbody>
                                             </table>
                                           </div>
                                         ) : (
                                           <div className="text-center p-4">
                                             <i className="fas fa-info-circle text-muted me-2"></i>
                                             <span className="text-muted">No Data Available</span>
                                           </div>
                                         )}
                                       </ModalBody>
                                       <ModalFooter>
                                         <Button color="secondary" onClick={toggleWorker}>
                                           <i className="fas fa-times me-1"></i>Close
                                         </Button>
                                       </ModalFooter>
                                     </Modal>
     </div>
    )
};
export default TenderRun;
                  