import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import TenderTable from "../New Tender/TenderTable";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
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

const DueWorkStartForm = ({tenderArray}) => { 
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1); 
  const [selectedRows, setSelectedRows] = useState([]);
  const [modaladd, setModaladd] = useState(false);
 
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
  WorkFormArray : [],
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
    NoOfBills: "",
     
  });
 
  const API_URL_SAVE = `${API_WEB_URLS.UpdateTenderRunMaster}/0/token`;
  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster"; 
  const API_URL_Update = `${API_WEB_URLS.NewTenderUpdate}/0/token`; 
  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/WorkStartedMaster";
  const API_URL5 = API_WEB_URLS.MASTER + "/0/token/WorkStartedMaster1";
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/NewTender_FormNo";
  const API_URL3 = API_WEB_URLS.MASTER + "/0/token/CategoryMaster";
  const API_URL4 = API_WEB_URLS.MASTER + "/0/token/staffmaster"; 
 
    useEffect(() => {
      // Wrap API calls in try-catch and add error handling
      const fetchData = async () => {
        try {
          await Fn_FillListData(dispatch, setState, "CategoryArray", `${API_URL3}/Id/0`);
          await Fn_FillListData(dispatch, setState, "StaffArray", `${API_URL4}/Id/0`);
          await Fn_FillListData(dispatch, setState, "FormNoArray", `${API_URL1}/Id/0`);
          await Fn_FillListData(dispatch, setState, "WorkFormArray", `${API_URL5}/Id/0`);
          console.log(tenderArray);
        } catch (error) {
          console.error("Error fetching data:", error);
          // Optionally show error message to user
          // You could set an error state here if needed
        }
      };

      fetchData();
    }, [tenderArray, dispatch]);

   const getCommaSeparatedIds = () =>
          selectedRows
            .map((index) => tenderArray[index]?.Id)
            .filter(Boolean)
    .join(",");
      
    const handleInputChange = (e) => {
      try {
        const { name, value } = e.target;
        console.log(name, value);
        setNewRow(prevRow => ({ ...prevRow, [name]: value }));
      } catch (error) {
        console.error("Error handling input change:", error);
      }
    };

    const handleFileInputChange = (e) => {
      const { name, files } = e.target;   
      setNewRow((prevRow) => ({
          ...prevRow,
          [name]: files[0],  
      }));
    };
   
    const toggleAdd = async (row) => { 
            console.log('row', row)
            const data = row.Id ? await Fn_FillListData(dispatch, setState, "FillArray", API_URL2 + "/Id/" + row.Id) : []
            console.log('data', data);
            if(data.length > 0){
              setNewRow((prevRow) => ({
                ...prevRow,
                DeptGSTNo: data[0].DeptGSTNo || '',
                Deposit2 : data[0].Deposit2 || '',
                MonthlyBill : data[0].MonthlyBill || '',
                TenderEndDate : data[0].TenderEndDate || '',
                TenderStartDate : data[0].TenderStartDate || '',
                setTimer : data[0].setTimer || '',
                TenderOfficerMobileNo : data[0].TenderOfficerMobileNo || '',
                TenderOfficerName : data[0].TenderOfficerName || '',
                FieldOfficerName : data[0].FieldOfficerName || '',
                FieldOfficerMobNo : data[0].FieldOfficerMobNo || '',
                BillOfficerName : data[0].BillOfficerName || '',
                BillOfficerMobileNo : data[0].BillOfficerMobileNo || '',
                SupervisorMobileNo : data[0].SupervisorMobileNo || '',
                SupervisorName : data[0].SupervisorName|| '',
                SecurityDepositScan : data[0].SecurityDepositScan || '',
                WorkOrderScan :  data[0].WorkOrderScan || '',
                AgreementCopyScan : data[0].AgreementCopyScan || '',
                ExperienceCopyScan : data[0].ExperienceCopyScan || '',
                Category : data[0].Category || '',
                FormNo : data[0].FormNo || '',
                NoOfBills : data[0].NoOfBills || '',
              
            }));
            }
            setState(prevState => ({
              ...prevState,
              id:row.Id
          }));
            setModaladd(!modaladd)   
    };

    const handleFormSubmit = async () => {
    const obj = JSON.parse(localStorage.getItem("YesBank"));

    let dueCount = 0;
    const formData = new FormData();

    const appendIfValid = (key, value) => {
      if (value !== null && value !== undefined && value !== "") {
        formData.append(key, value);
      } else {
        dueCount += 1;
      }
    };

    appendIfValid("Deposit2", newRow.Deposit2 || 0);
    appendIfValid("FormNo", state.FormNoArray[0].FormNo || ''); 
    appendIfValid("MonthlyBill", newRow.MonthlyBill|| 0);
    appendIfValid("TotalDeposit", (parseFloat(state.FillArray[0]?.EMDAmt || 0) + parseFloat(newRow.Deposit2 || 0)).toFixed(2));
    appendIfValid("UserId", obj?.Id);
    appendIfValid("setTimer", newRow.setTimer || '');
    appendIfValid("TenderStartDate", newRow.TenderStartDate);
    appendIfValid("TenderEndDate", newRow.TenderEndDate);
    formData.append("DeptGSTNo", newRow.DeptGSTNo);   
    formData.append("WorkStatus", 1);   
    
  
  if (state.FillArray[0]?.AgreementCopyScan) { 
    appendIfValid("AgreementCopyScan", state.FillArray[0].AgreementCopyScan); 
  } else { 
    appendIfValid("AgreementCopyScan", newRow.AgreementCopyScan); 
  }

   
  if (state.FillArray[0]?.WorkOrderScan) { 
    appendIfValid("WorkOrderScan", state.FillArray[0].WorkOrderScan); 
  } else { 
    appendIfValid("WorkOrderScan", newRow.WorkOrderScan); 
  }


  if (state.FillArray[0]?.ExperienceCopyScan) { 
    appendIfValid("ExperienceCopyScan", state.FillArray[0].ExperienceCopyScan); 
  } else { 
    appendIfValid("ExperienceCopyScan", newRow.ExperienceCopyScan); 
  }

  
  if (state.FillArray[0]?.BOQCopyScan) { 
    appendIfValid("BOQCopyScan", state.FillArray[0].BOQCopyScan); 
  } else { 
    appendIfValid("BOQCopyScan", newRow.BOQCopyScan); 
  }
  
  if (state.FillArray[0]?.SecurityDepositScan) { 
    appendIfValid("SecurityDepositScan", state.FillArray[0].SecurityDepositScan); 
  } else { 
    appendIfValid("SecurityDepositScan", newRow.SecurityDepositScan); 
  }

  if (state.FillArray[0]?.Category) { 
    appendIfValid("F_Category", state.FillArray[0].F_Category); 
  } else { 
    appendIfValid("F_Category", newRow.F_Category); 
  }
  
  if(newRow.SupervisorName){
    appendIfValid("SupervisorName", newRow.SupervisorName);  
  }
     if(newRow.SupervisorMobileNo){
      appendIfValid("SupervisorMobileNo", newRow.SupervisorMobileNo); 
     }
     if(newRow.BillOfficerName){
      appendIfValid("BillOfficerName", newRow.BillOfficerName);  
     }
     if(newRow.BillOfficerMobileNo){
      appendIfValid("BillOfficerMobileNo", newRow.BillOfficerMobileNo); 
     }
    
    if(newRow.FieldOfficerMobNo){
      appendIfValid("FieldOfficerMobNo", newRow.FieldOfficerMobNo);  
    }

    if(newRow.FieldOfficerName){
      appendIfValid("FieldOfficerName", newRow.FieldOfficerName);  
    }
    
    if(newRow.TenderOfficerMobileNo){
      appendIfValid("TenderOfficerMobileNo", newRow.TenderOfficerMobileNo);
    }

    if(newRow.TenderOfficerName){
      appendIfValid("TenderOfficerName", newRow.TenderOfficerName);  
    }

    // if(newRow.NoOfBills){
    //   appendIfValid("NoOfBills", newRow.NoOfBills);  
    // }

    if (state.FillArray[0]?.NoOfBills) { 
      appendIfValid("NoOfBills", state.FillArray[0].NoOfBills); 
    } else { 
      appendIfValid("NoOfBills", newRow.NoOfBills); 
    }

    appendIfValid("DuePoint", dueCount);
        
    try {
        await Fn_AddEditData(
            dispatch,
            setState,
            { arguList: { id: state.id || 0, formData } },
            API_URL_SAVE,
            true,
            "NewTender",
            navigate,
            "#"
        );
        
        // Only close modal if save was successful
        setModaladd(false);

    } catch (error) {
        console.error("Error in form submission:", error);
        // Optionally show error message to user
    }
};
        
    const handleRowSelection = (index) => {
            setSelectedRows((prev) =>
              prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
            );
    };
        
    const handleWorker = (row) => {   
            //  setWorkerDetails(row);
             toggleWorker();
             Fn_FillListData(dispatch, setState, "WorkerDetails", API_URL11 + "/Id/" + row.Id);
    }

   const handlebtn1 = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return; // Stop execution if no rows are selected
  }

   // Check if FillArray exists and has items
   const hasNonZeroDuePoint = selectedRows.some(index => 
    tenderArray[index] && tenderArray[index].DuePoint !== 0
  );
  
  if (hasNonZeroDuePoint) {
    alert("Please fill the form");
    return;
  }
  
  const IdsString = getCommaSeparatedIds();
  console.log(IdsString);
  const obj = JSON.parse(localStorage.getItem("YesBank"));
  let formData = new FormData();
  formData.append("Ids", IdsString);
  formData.append("F_PostMasterTo",  31);
  formData.append("UserId",  obj.Id);
  formData.append("PaymentDemand", true);
  formData.append("WorkStatus",  true);
 
  await Fn_AddEditData(
    dispatch,
    setState,
    { arguList: { id: 0, formData: formData } },
    API_URL_Update,
    true,
    "TenderRun",
    navigate,
    "#"
  );
  window.location.reload();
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
 
return(         
   <div style={{ marginTop: "20px" }}>
      <Breadcrumbs
        title="DUE WORK STARTED FORM"
        breadcrumbItem="DUE WORK STARTED FORM"
      />
      {tenderArray.length > 0 && (
        <TenderTable
          data={tenderArray}
          headerBgColor="#f8d7da"
           
          handleRowSelection={handleRowSelection}
          handleWorker = {handleWorker}
          toggleAdd={toggleAdd}
        />
      )}
   
   <div
    style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: '18vh'
    }}
  > 
  <span style={{ marginRight: "20px" }}>
    <Button
       style={{ backgroundColor: '#3A7D44', border: "none", color: 'black' }}
       className="d-flex align-items-center mt-2"
      onClick={handlebtn1}
    >
      <span>SEND TO SECURITY DEPOSIT DEMAND VERIFY</span>
      <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
    </Button>
  </span>
    </div>
    
        <Modal isOpen={modaladd} toggle={toggleAdd} size="lg">
          <ModalHeader toggle={toggleAdd}
          style={{ backgroundColor: "#C6EBC5", color: "white" }}
          >
            <i className="fas fa-users me-2"></i> ADD NEW RECORD</ModalHeader>
          <ModalBody style={styles.modalBody}>
            <>
              <h3 style={styles.header}>
                <center>WORK STARTED FORM </center>
              </h3>

              {state.FillArray.length > 0 && (
              <table style={styles.modalBody}>
                <thead>
                  <th style={styles.header}>S.NO.</th>
                  <th style={styles.header}>PARTICULARS</th>
                  <th style={styles.header}>TYPE HERE</th>
                   
                </thead>
                <tbody>
                  <tr>
                    <td style={styles.cell}>1</td>
                    <td style={styles.cell}>FILE NO.</td>
                    <td style={styles.cell}>
                    {state.FillArray[0].FileNo}
                     
                    </td> 
                  </tr>

                  <tr>
                  <td style={styles.cell}>2</td>
                  <td style={styles.cell}>WORK STARTED FORM NO.</td>
                  
                  <td style={styles.cell}> {newRow?.FormNo || state.FormNoArray[0]?.FormNo}</td>
                </tr>


                  <tr>
                    <td style={styles.cell}>3</td>
                    <td style={styles.cell}>SELECT CATEGORY</td>
                    <td style={styles.cell}>
                    {state.FillArray && state.FillArray.length > 0 && state.FillArray[0].Category ? (
              <Input
                type="text"
                value={state.FillArray[0].Category}
                
              />
            ) : (
                  <Input
                        name="F_Category"
                      
                        value={newRow?.F_Category || ""}
                        onChange={handleInputChange}
                        type="select"
                      >
                        <option value="">Select</option>
                        {state.CategoryArray?.length > 0 &&
                          state.CategoryArray.map((option) => (
                            <option key={option.Id} value={option.Id}>
                              {option.Name}
                            </option>
                          ))}
                      </Input>
            )}
                       
                     
                    </td> 
                  </tr>
   
                <tr>
                  <td style={styles.cell}>4</td>
                  <td style={styles.cell}>TENDER WORK TYPE</td>
                  <td style={styles.cell}>{state.FillArray[0]['WORK TYPE']}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>5</td>
                  <td style={styles.cell}>DEPARTMENT</td>
                  <td style={styles.cell}>{state.FillArray[0].DEPARTMENT}</td> 
                </tr>

                <tr>
                  <td style={styles.cell}>6</td>
                  <td style={styles.cell}>LOCATION</td>
                  <td style={styles.cell}>{state.FillArray[0].LOCATION}
                  </td> 
                </tr>
  
                  <tr>
                    <td style={styles.cell}>7</td>
                    <td style={styles.cell}>WORK STATUS</td>
                   <td style={styles.cell}>{state.FillArray[0].WorkStatus == 1 ? 'Run': 'Run'}</td>
                  </tr>
  
                  <tr>
                    <td style={styles.cell}>8</td>
                    <td style={styles.cell}>FIRM NAME</td>
                    <td style={styles.cell}> 
                    {state.FillArray[0]['FIRM NAME']}
                    
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>9</td>
                    <td style={styles.cell}>PARTNER NAME</td>
                    <td style={styles.cell}>
                    {state.FillArray[0]['PARTNER NAME']}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>10</td>
                    <td style={styles.cell}>TENDER VALUE</td>
                    <td style={styles.cell}>
                    {state.FillArray[0]['TENDER VALUE']}
                    
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>11</td>
                    <td style={styles.cell}>ONLINE/OFFLINE</td>
                    <td style={styles.cell}>
                    { state.FillArray[0]['ONLINE/OFFLINE']}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>12</td>
                    <td style={styles.cell}>EPROC/SPPP/GEM/OTHER</td>
                    <td style={styles.cell}>
                    { state.FillArray[0]['EPROC/SPPP/GEM/OTHER']}
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>13</td>
                    <td style={styles.cell}>TENDER START DATE</td>
                    <td style={styles.cell}>
                      <Input
                        onChange={handleInputChange}
                        type="date"
                        name="TenderStartDate"
                        value={newRow.TenderStartDate}
                      />
                      
                    </td>       
                  </tr>

                  <tr>
                    <td style={styles.cell}>14</td>
                    <td style={styles.cell}>TENDER END DATE</td>
                    <td style={styles.cell}>
                      <Input
                        onChange={handleInputChange}
                        type="date"
                        name="TenderEndDate"
                        value={newRow.TenderEndDate}
                      >
                       
                      </Input>
                      
                    </td>  
                  </tr>

                  <tr>
                    <td style={styles.cell}>15</td>
                    <td style={styles.cell}>TIMER SET</td>
                    <td style={styles.cell}>
                      <Input
                        onChange={handleInputChange}
                        type="date"
                        name="setTimer"
                        value={newRow.setTimer}
                      >
                        {" "}
                      </Input>
                      
                    </td>  
                  </tr>


                  <tr>
                    <td style={styles.cell}>16</td>
                    <td style={styles.cell}> APPROX MONTHLY BILL</td>
                    <td style={styles.cell}>
                      <Input
                        type="number"
                        value={newRow.MonthlyBill}
                        name="MonthlyBill"
                        onChange={handleInputChange}
                      >
                        
                      </Input>
                       
                    </td>
                  </tr>

                  <tr>
            <td style={styles.cell}>17</td>
            <td style={styles.cell}>SECURITY DEPOSIT1(EMD)</td>
            <td style={styles.cell}>{state.FillArray[0]['EMD Amt']}
            </td>
          </tr>

          <tr>
            <td style={styles.cell}>18</td>
            <td style={styles.cell}>SECURITY DEPOSIT2</td>
            <td style={styles.cell}>
              <Input
                type="number"
                value={newRow.Deposit2 || 0}
                name="Deposit2"
                onChange={handleInputChange}
              />
                
            </td>
          </tr>

          <tr>
            <td style={styles.cell}>19</td>
            <td style={styles.cell}>TOTAL DEPOSIT</td>
            <td style={styles.cell}>
              
              
              <Input
                type="number"
         
                value= {(parseFloat(state.FillArray[0]['EMD Amt'] || 0) + parseFloat(newRow.Deposit2 || 0)).toFixed(2) }  
                name="Deposit2"
                onChange={handleInputChange}
              />
            </td>
          </tr>

                 <tr> <td style={styles.subheader}></td><td style={styles.subheader}>
                <h6><center>MAIN MENU DATA SCAN</center></h6>
              </td> <td style={styles.subheader}></td>
                  </tr>

                  <tr>
            <td style={styles.cell}>20</td>
            <td style={styles.cell}>SECURITY DEPOSIT COPY SCAN</td>
            <td style={styles.cell}>
            {state.FillArray && state.FillArray.length > 0 && state.FillArray[0].SecurityDepositScan ? (
              <Input
                type="text"
                value={state.FillArray[0].SecurityDepositScan}
                
              />
            ) : (
              <Input
                    type="file"
                    id="fileInput"
                    name="SecurityDepositScan"  
                    onChange={handleFileInputChange}  
                   
                />
            )}
               
                 
            </td>
        </tr>

                  <tr>
            <td style={styles.cell}>21</td>
            <td style={styles.cell}>WorkOrderScan</td>
            <td style={styles.cell}>
            {state.FillArray && state.FillArray.length > 0 && state.FillArray[0].WorkOrderScan ? (
              <Input
                type="text"
                value={state.FillArray[0].WorkOrderScan}
                
              />
            ) : (
              <Input
              type="file"
              id="fileInput"
              name="WorkOrderScan"  
              onChange={handleFileInputChange}  
          />
            )}
               
                 
            </td>
        </tr>


        <tr>
            <td style={styles.cell}>22</td>
            <td style={styles.cell}>BOQ COPY SCAN</td>
            <td style={styles.cell}>
            {state.FillArray && state.FillArray.length > 0 && state.FillArray[0].BOQCopyScan ? (
              <Input
                type="text"
                value={state.FillArray[0].BOQCopyScan}
                
              />
            ) : (
              <Input
                    type="file"
                    
                    name="BOQCopyScan"  
                    onChange={handleFileInputChange}  
                />
            )} 
 
            </td>
        </tr>

        <tr>
            <td style={styles.cell}>23</td>
            <td style={styles.cell}>AgreementCopyScan</td>
            <td style={styles.cell}>
            {state.FillArray && state.FillArray.length > 0 && state.FillArray[0].AgreementCopyScan ? (
              <Input
                type="text"
                value={state.FillArray[0].AgreementCopyScan}
                
              />
            ) : (
              <Input
                    type="file"
                    name="AgreementCopyScan"  
                    onChange={handleFileInputChange}  
                />
            )}
                
              
            </td>
        </tr>
         
        <tr>
            <td style={styles.cell}>24</td>
            <td style={styles.cell}>ExperienceCopyScan</td>
            <td style={styles.cell}>
            {state.FillArray && state.FillArray.length > 0 && state.FillArray[0].ExperienceCopyScan ? (
              <Input
                type="text"
                value={state.FillArray[0].ExperienceCopyScan}
                
              />
            ) : (
              <Input
              type="file"
              name="ExperienceCopyScan"  
              onChange={handleFileInputChange}  
          />
            )}
                
                  
            </td>
        </tr>

        

        <tr> <td style={styles.subheader}></td><td style={styles.subheader}>
                <h6><center>GOVT. OFFICE DETAIL</center></h6>
              </td><td style={styles.subheader}></td>
                  </tr>


        <tr>
                    <td style={styles.cell}>25</td>
                    <td style={styles.cell}>DEPARTMENT GST No.</td>
                    <td style={styles.cell}>
                    <Input
                        name="DeptGSTNo"
                        value={newRow.DeptGSTNo}
                        onChange={handleInputChange}
                        type="text"
                      >   
                      </Input>
                      
                    </td>
                  </tr>

                  <tr> 
                    <td style={styles.cell}>26</td>
                    <td style={styles.cell}>DEPARTMENT CLERK NAME FOR BILL</td>
                    <td style={styles.cell}>
                      <Input
                        onChange={handleInputChange}
                        type="text"
                        name="BillOfficerName"
                        value={newRow.BillOfficerName}
                      />
                    </td>
                  </tr>

                  <tr>
                    <td style={styles.cell}>27</td>
                    <td style={styles.cell}>DEPARTMENT CLERK MOBILE NO. FOR BILL</td>
                    <td style={styles.cell}>
                      <Input
                        onChange={handleInputChange}
                        type="number"
                        name="BillOfficerMobileNo"
                        value={newRow.BillOfficerMobileNo}
                      />
                    </td>   
                  </tr>

                  <tr> 
                    <td style={styles.cell}>28</td>
                    <td style={styles.cell}>DEPARTMENT CLERK NAME FOR TENDER</td>
                    <td style={styles.cell}>
                      <Input
                        onChange={handleInputChange}
                        type="text"
                        name="FieldOfficerName"
                        value={newRow.FieldOfficerName}
                      />
                    </td>  
                  </tr>

                  <tr> 
                    <td style={styles.cell}>29</td>
                    <td style={styles.cell}>DEPARTMENT CLERK MOBILE NO. FOR TENDER</td>
                    <td style={styles.cell}>
                      <Input
                        onChange={handleInputChange}
                        type="number"
                        name="FieldOfficerMobNo"
                        value={newRow.FieldOfficerMobNo}
                      />
                    </td>  
                  </tr>

                  


                  <tr> <td style={styles.subheader}></td><td style={styles.subheader}>
                <h6><center>OUR OFFICE DETAIL</center></h6>
              </td><td style={styles.subheader}></td>
                  </tr>


                  

                  <tr> 
                <td style={styles.cell}>30</td>
                    <td style={styles.cell}>SUPERVISOR NAME </td>
                    <td style={styles.cell}>

                      <Input
                        onChange={handleInputChange}
                        type="text"
                        value={newRow.SupervisorName}
                        name= "SupervisorName"
                      >
                        
                      </Input>
                    </td> 
                   </tr>

                <tr>
                <td style={styles.cell}>31</td>
                    <td style={styles.cell}>SUPERVISOR MOBILE NO</td>
                    <td style={styles.cell}>
                      <Input
                        onChange={handleInputChange}
                        type="number"
                        name="SupervisorMobileNo"
                        value={newRow.SupervisorMobileNo}
                      >
                        {" "}
                      </Input>
                    </td>    
                </tr>
                

                  
                  <tr> 
                <td style={styles.cell}>32</td>
                    <td style={styles.cell}>OFFICE COMMANDO NAME</td>
                    <td style={styles.cell}>
                      <Input
                        onChange={handleInputChange}
                        type="text"
                        name="TenderOfficerName"
                        value={newRow.TenderOfficerName}
                      />
                    </td>  
                  </tr>

                <tr> 
                <td style={styles.cell}>33</td>
                    <td style={styles.cell}>OFFICE COMMANDO MOB NO.</td>
                    <td style={styles.cell}>
                      <Input
                        onChange={handleInputChange}
                        type="number"
                        name="TenderOfficerMobileNo"
                        
                        value={newRow.TenderOfficerMobileNo}
                      />
                    </td>
                  </tr>

              
                  <tr> 
                <td style={styles.cell}>34</td>
                    <td style={styles.cell}>No. of Bills</td>
                    <td style={styles.cell}>
                      <Input
                        onChange={handleInputChange}
                        type="number"
                        name="NoOfBills"
                        
                        value={newRow.NoOfBills}
                      />
                    </td>
                  </tr>
                                </tbody>

              </table>
              )}
            </>
          </ModalBody>
          <ModalFooter>
            <Button style={{
              backgroundColor: "#C6EBC5",
              color: "black",
              border: "none",
              fontWeight: "bold",
            }}  onClick={handleFormSubmit }>
              Save
            </Button>
            
            <Button color="secondary" onClick={toggleAdd}>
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
export default DueWorkStartForm;
