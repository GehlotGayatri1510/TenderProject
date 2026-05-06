import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import TenderTable from "./TenderTable";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  FormGroup,
  Label,
  Input,
  Card,
} from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { Fn_GetReport } from "../../store/Functions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

//PAYEMNTReceived(RUN)
const TenderSecurityReceived = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tenderArray, settenderArray] = useState([]);
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [selectedRows, setSelectedRows] = useState([]);
  const [state, setState] = useState({
    id: 0,
    UserArray: [],
    FileNo: [],
    WorkerDetails: [],
    formData: {},
    isProgress: true,

    F_TenderFileMasterH: null,
    BankArray: [],
    LedgerArray: [],
    LedgerGroupArray: [],
    AmountDetails: [],
    PaymentMethod: [
      {
        Id: 1,
        Name: "Cash",
      },
      {
        Id: 2,
        Name: "Online/Bank",
      },
      {
        Id: 3,
        Name: "Cheque",
      },
      {
        Id: 4,
        Name: "DD",
      },
      {
        Id: 5,
        Name: "FDR",
      },
      {
        Id: 6,
        Name: "BG",
      },
    ],
   
  });
  const [modalfees, setModalfees] = useState(false);
  const toggleFees = () => setModalfees(!modalfees);
  const [TotalAmount1, setTotalAmount1] = useState(0);
  const [dropdownData, setDropdownData] = useState([]);
  const [TotalLedgerAmount, setTotalLedgerAmount] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDropdown, setSelectedDropdown] = useState("");
  const [TotalAmount, setTotalAmount] = useState(null);
  const [F_TenderFileMaster, setF_TenderFileMaster] = useState(null);
  const [modalamt, setModalamt] = useState(false);
  const toggleAmount = () => setModalamt(!modalamt);
  const [userName, setUserName] = useState("");
  const [paymentRow, setPaymentRow] = useState({});

  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
  const API_URL_Update = `${API_WEB_URLS.NewTenderUpdate}/0/token`;
  const API_URL9 = API_WEB_URLS.MASTER + "/0/token/PaymentReceivedSecurity";
  const API_URL10 = API_WEB_URLS.MASTER + "/0/token/LedgerGroupSuperMaster";
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/GetLedgerGroupMaster";
  const API_URL13 = API_WEB_URLS.AmountMaster + "/0/token";
  const API_URL_GETBAL = API_WEB_URLS.GetBalanceUsers + "/0/token";
  const API_URL_SAVEAMT = `${API_WEB_URLS.VoucherH}/0/token`;
  const API_URL14 = API_WEB_URLS.MASTER + "/0/token/GetUserMaster";
  const API_URL4 = API_WEB_URLS.MASTER + "/0/token/GetVoucherHMaster";

  useEffect(() => {
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    setUserName(obj.Name || obj.UserName || obj.Id);
    Fn_FillListData(
      dispatch,
      setState,
      "UserArray",
      API_URL14 + "/Id/" + obj.Id
    );
    Fn_FillListData(dispatch, setState, "BankArray", API_URL10 + "/Id/0");
    Fn_FillListData(dispatch, setState, "LedgerGroupArray", API_URL1 + "/Id/0");

    Fn_FillListData(
      dispatch,
      settenderArray,
      "gridData",
      `${API_URL9}/Id/${49}`
    );
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "PaymentType" && value !== "3") {
      setDropdownData((prevData) => {
        const updatedData = [...prevData];
        updatedData[0] = { ...updatedData[0], ChequeNo: "" };
        return updatedData;
      });
    }

    setDropdownData((prevData) => {
      const updatedData = [...prevData];
      updatedData[0] = { ...updatedData[0], [name]: value };

      // Calculate new TotalAmount1
      const emd = Number(updatedData[0]?.emd || 0);
      const processing = Number(updatedData[0]?.processing || 0);
      const tender = Number(updatedData[0]?.tender || 0);
      const total = emd + processing + tender;
      setTotalAmount1(total);

      // Calculate TotalLedgerAmount
      const bankBalance = Number(updatedData[0]?.Balance || 0);
      const ledgerAmount = bankBalance - total;
      setTotalLedgerAmount(ledgerAmount);

      return updatedData;
    });
  };

  const handleDropdownChange = (e) => {
    const { name, value } = e.target;
    setSelectedDropdown(value);
    let vformData = new FormData();
    vformData.append("Id", value || 0);

    Fn_GetReport(
      dispatch,
      setDropdownData,
      "tenderData",
      API_URL_GETBAL,
      { arguList: { id: 0, formData: vformData } },
      true
    );
  };

  const getCommaSeparatedIds = () => {
    if (!Array.isArray(selectedRows)) {
      return selectedRows?.toString() || '';
    }
    return selectedRows
      .map((id) => id)
      .filter(Boolean)
      .join(",");
  };

  const handlebtn1 = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return;
    }

    const IdsString = getCommaSeparatedIds();
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 38);
    formData.append("UserId", obj.Id);
    formData.append("PaymentReceipt", true);

    try {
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
    } catch (error) {
      console.error("Error in handlebtn1:", error);
      alert("An error occurred while processing your request");
    }
  };

  const handleRowSelection = (index) => {
    setSelectedRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleWorker = (row) => {
    toggleWorker();
    Fn_FillListData(
      dispatch,
      setState,
      "WorkerDetails",
      API_URL11 + "/Id/" + row.Id
    );
  };

  const toggleView2 = (row) => {
    if (!row) {
      console.error("No row data provided");
      return;
    }

    setSelectedRows([row.Id]);
    setTotalAmount(row.Amount);
    setPaymentRow(row);
    setF_TenderFileMaster(row.Id);
    setModalOpen(!modalOpen);

    // Ensure BankArray is available
    if (!state.BankArray || state.BankArray.length === 0) {
      console.error("BankArray is empty");
      return;
    }

    const bankArrayId = state.BankArray[0]?.Id;
    if (!bankArrayId) {
      console.error("Invalid bank array ID");
      return;
    }

    // Fetch FillArray
    Fn_FillListData(
      dispatch,
      setState,
      "FillArray",
      `${API_URL4}/${bankArrayId}/${row.Id}`
    );

    // Update state
    setState((prevState) => ({
      ...prevState,
      id: row.Id,
      selectedBankId: bankArrayId,
    }));
  };

  const handlebtn5 = () => {
    // Calculate total from dropdownData
    const emd = Number(dropdownData[0]?.emd || 0);
    const processing = Number(dropdownData[0]?.processing || 0);
    const tender = Number(dropdownData[0]?.tender || 0);
    const total = emd + processing + tender;
    
    setTotalAmount1(total);
    
    // Calculate TotalLedgerAmount
    const bankBalance = Number(dropdownData[0]?.Balance || 0);
    const ledgerAmount = bankBalance - total;
    setTotalLedgerAmount(ledgerAmount);
    
    toggleFees();
  };

  const handleAmountSubmit = async () => {
    try {
      const obj = JSON.parse(localStorage.getItem("YesBank"));
      const bankArrayId = state.BankArray[0]?.Id;
      
      if (!bankArrayId) {
        alert("Please select a bank first");
        return;
      }

      const formData = new FormData();
      formData.append("VoucherDate", dropdownData[0]?.VoucherDate || new Date().toISOString().split('T')[0]);
      formData.append(
        "Amount",
        state.FillArray?.[0]?.CRAmt || dropdownData[0]?.TotalAmount1 || 0
      );
      formData.append("UserId", obj.Id);
      formData.append("F_LedgerMasterDr", selectedDropdown);
      formData.append("F_LedgerMasterCr", paymentRow.F_LedgerMaster);
      formData.append("F_VoucherTypeMaster", 9);
      formData.append("Charges", dropdownData[0]?.Charges || 0);
      formData.append("F_LedgerMaster", bankArrayId);
      formData.append("AmtType", "PAYMENT RECEIVED");
      formData.append("F_TenderFileMaster", F_TenderFileMaster);
      
      formData.append(
        "PaymentType",
        state.FillArray?.[0]?.PT || dropdownData[0]?.PaymentType || ""
      );
      formData.append(
        "Remarks",
        state.FillArray?.[0]?.Remark || dropdownData[0]?.Remarks || ""
      );

      if (dropdownData[0]?.PaymentType === "3") {
        formData.append("ChequeNo", dropdownData[0]?.ChequeNo || "");
      }

      await Fn_AddEditData(
        dispatch,
        setState,
        { arguList: { id: 0, formData: formData } },
        API_URL_SAVEAMT,
        true,
        "memberid",
        navigate,
        "#"
      );

      window.location.reload();
    } catch (error) {
      console.error("Error in handleAmountSubmit:", error);
      alert("An error occurred while submitting the amount");
    }
  };

  const handleAmount = (row) => {
    toggleAmount();
    let vformData = new FormData();
    vformData.append("InputTenderId", row.Id || 0);

    Fn_GetReport(
      dispatch,
      setState,
      "AmountDetails",
      API_URL13,
      { arguList: { id: 0, formData: vformData } },
      true
    );
  };

  return (
    <>
      <div style={{ marginTop: "20px" }}>
        <Breadcrumbs
          title="TENDER RECEIVED"
          breadcrumbItem="TENDER RECEIVED"
        />

        {tenderArray.length > 0 && (
          <TenderTable
            data={tenderArray}
            headerBgColor="#f8d7da"
            SerialNoColor="#C6EBC5"
            handleRowSelection={handleRowSelection}
            handleWorker={handleWorker}
            toggleView2={toggleView2}
            handleAmount={handleAmount}
          />
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "18vh",
          }}
        >
          <span style={{ marginRight: "20px" }}>
            <Button
              style={{
                backgroundColor: "#3A7D44",
                border: "none",
                color: "black",
              }}
              className="d-flex align-items-center mt-2"
              //onClick={handlebtn1}
              onClick={() => {
                if (selectedRows.length === 1) {
                  const selectedRow = tenderArray[selectedRows[0]];
                  toggleView2(selectedRow);
                } else {
                  alert("Please select exactly one row");
                }
              }}
            >
              <span>SEND TO FINISH(RUN)</span>
              <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
            </Button>
          </span>
        </div>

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

        <Modal isOpen={modalamt} toggle={toggleAmount}>
          <ModalHeader toggle={toggleAmount}>
            Payment Received Summary Report
          </ModalHeader>
          <ModalBody>
            {state.AmountDetails.length > 0 ? (
              <>
                <table style={{ borderCollapse: "collapse", width: "100%" }}>
                  <thead>
                    <tr>
                      <th
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        Total Amount
                      </th>
                      <th
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        Amount
                      </th>
                      <th
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        Available Balance
                      </th>
                      <th
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.AmountDetails.map((amt, i) => (
                      <tr key={amt.Id}>
                        <td
                          style={{
                            border: "1px solid black",
                            padding: "8px",
                            backgroundColor: "#f8d7da",
                          }}
                        >
                          {amt.Deposit2}
                        </td>
                        <td
                          style={{
                            border: "1px solid black",
                            padding: "8px",
                            backgroundColor: "#f8d7da",
                          }}
                        >
                          {amt.VoucherLAmount}
                        </td>
                        <td
                          style={{
                            border: "1px solid black",
                            padding: "8px",
                            backgroundColor: "#f8d7da",
                          }}
                        >
                          {amt.AmountRemaining1}
                        </td>
                        <td
                          style={{
                            border: "1px solid black",
                            padding: "8px",
                            backgroundColor: "#f8d7da",
                          }}
                        >
                          {amt.VoucherDate}
                        </td>
                      </tr>
                    ))}

                    {/* Add Total Row */}
                    <tr>
                      <td
                        colSpan="1"
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#e2e3e5",
                          fontWeight: "bold",
                        }}
                      >
                        Total
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#e2e3e5",
                          fontWeight: "bold",
                        }}
                      >
                        {/* Calculate the sum of VoucherLAmount */}
                        {state.AmountDetails.reduce(
                          (total, amt) => total + amt.VoucherLAmount,
                          0
                        )}
                      </td>
                      {/* Empty cells for remaining columns */}
                      <td
                        colSpan="2"
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#e2e3e5",
                        }}
                      ></td>
                    </tr>
                  </tbody>
                </table>
              </>
            ) : (
              <h3>No Data Available</h3>
            )}
          </ModalBody>
          <ModalFooter>
            <Button color="secondary" onClick={toggleAmount}>
              Close
            </Button>
          </ModalFooter>
        </Modal>

        <Modal isOpen={modalOpen} toggle={toggleView2}>
          <ModalHeader toggle={toggleView2}>ADD BALANCE</ModalHeader>
          <ModalBody>
            <FormGroup>
              <Label for="exampleSelect">Select Bank</Label>
              <Input
                type="select"
                name="selectedDropdown"
                id="bankSelect"
                value={selectedDropdown}
                onChange={handleDropdownChange}
              >
                <option value="">Select Bank</option>
                {state.BankArray &&
                  state.BankArray.map((option) => (
                    <option key={option.Id} value={option.Id}>
                      {option.Name}
                    </option>
                  ))}
              </Input>
            </FormGroup>

            {dropdownData.length > 0 && (
              <div>
                <table style={{ borderCollapse: "collapse", width: "100%" }}>
                  <thead>
                    <th
                      style={{
                        border: "1px solid black",
                        padding: "8px",
                        backgroundColor: "#f8d7da",
                      }}
                    >
                      {" "}
                      ADD BALANCE
                    </th>
                    <th
                      style={{
                        border: "1px solid black",
                        padding: "8px",
                        backgroundColor: "#f8d7da",
                      }}
                    >
                      {dropdownData[0].BankName}
                    </th>
                    <th
                      style={{
                        border: "1px solid black",
                        padding: "8px",
                        backgroundColor: "#f8d7da",
                      }}
                    >
                      A/C{dropdownData[0].AccountNo}
                    </th>
                  </thead>

                  <tbody>
                    <tr>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      ></td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        {dropdownData[0].BankAddress}
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      ></td>
                    </tr>

                    <tr>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        {dropdownData[0].BankName} BALANCE
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        {dropdownData[0].Balance}
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        AUTO
                      </td>
                    </tr>

                    <tr>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        NAME
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        {state.UserArray[0].Name}
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        AUTO
                      </td>
                    </tr>

                    <tr>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        DATE
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        {dropdownData[0].VoucherDate}
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        AUTO
                      </td>
                    </tr>

                    <tr>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        PARTICULAR
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        {paymentRow.LedgerName}
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        AUTO
                      </td>
                    </tr>

                    <tr>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        AMOUNT CHARGES
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        {state.FillArray?.length > 0 ? (
                          <input
                            type="number"
                            value={state.FillArray[0].Charges}
                            readOnly
                          />
                        ) : (
                          <input
                            name="Charges"
                            type="number"
                            value={dropdownData[0].Charges}
                            onChange={(e) => handleChange(e)}
                          ></input>
                        )}
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      ></td>
                    </tr>

                     <tr>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          
                        }}
                      >
                        CR AMOUNT
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          
                        }}
                      >
                        <button  
                          style={{
                            padding: "5px 15px",
                            backgroundColor: "#4CAF50",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }} 
                          onClick={toggleFees}
                        > 
                          {state.FillArray?.length > 0 ? (
                            <span>₹ {state.FillArray[0].CRAmt || 0}</span>
                          ) : (
                            <span>₹ {TotalAmount1 || 0}</span>
                          )}
                        </button>
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          
                        }}
                      >
                        {TotalLedgerAmount} (AVAILABLE)
                      </td>
                    </tr>



                    <tr>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        REMARKS
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        {state.FillArray?.length > 0 ? (
                          <input
                            type="text"
                            value={state.FillArray[0].Remark}
                            readOnly
                          />
                        ) : (
                          <input
                            name="Remarks"
                            type="text"
                            value={dropdownData[0].Remarks}
                            onChange={(e) => handleChange(e)}
                          ></input>
                        )}
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      ></td>
                    </tr>

                    <tr>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        LIST
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        {state.FillArray?.length > 0 ? (
                          <input
                            type="text"
                            value={state.FillArray[0].Payment_Type}
                            readOnly
                          />
                        ) : (
                          <Input
                            type="select"
                            name="PaymentType"
                            value={dropdownData[0].PaymentType}
                            onChange={(e) => handleChange(e)}
                          >
                            <option value="">Select</option>
                            {state.PaymentMethod &&
                              state.PaymentMethod.map((option) => (
                                <option key={option.Id} value={option.Id}>
                                  {option.Name}
                                </option>
                              ))}
                          </Input>
                        )}

                        {dropdownData[0].PaymentType === "3" && (
                          <div style={{ marginTop: "10px" }}>
                            <Label for="ChequeNo">Cheque No.</Label>
                            <Input
                              type="text"
                              id="ChequeNo"
                              name="ChequeNo"
                              value={dropdownData[0].ChequeNo || ""}
                              onChange={(e) => handleChange(e)}
                            />
                          </div>
                        )}
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      ></td>
                    </tr>

                   

                    <tr>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        {" "}
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        <Button
                          className="btn-success"
                          onClick={handleAmountSubmit}
                        >
                          SUBMIT
                        </Button>
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        <div>
                          <Button color="primary" onClick={handlebtn1}>
                            SEND TO FINISH(RUN)
                          </Button>
                        </div>
                      </td>
                     
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </ModalBody>
          <ModalFooter>
            <Button color="secondary" onClick={toggleView2}>
              Close
            </Button>
          </ModalFooter>
        </Modal>

        <Modal size="lg" isOpen={modalfees} toggle={toggleFees}>
          <ModalHeader
            toggle={toggleFees}
            style={{ backgroundColor: "#C6EBC5", color: "white" }}
          >
            <i className="fas fa-users me-2"></i> CR Amount
          </ModalHeader>

          <ModalBody>
            <table style={{ borderCollapse: "collapse", width: "100%" }}>
              <thead>
                <tr>
                  <th
                    style={{
                      border: "1px solid black",
                      padding: "4px 8px",
                      backgroundColor: "#f8d7da",
                    }}
                  >
                    Name
                  </th>
                  <th
                    style={{
                      border: "1px solid black",
                      padding: "4px 8px",
                      backgroundColor: "#f8d7da",
                    }}
                  >
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td style={{ border: "1px solid black", padding: "4px 8px" }}>
                    EMD AMOUNT
                  </td>
                  <td style={{ border: "1px solid black", padding: "4px 8px" }}>
                    <input
                      type="number"
                      value={dropdownData[0]?.emd || ""}
                      name="emd"
                      onChange={handleChange}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ border: "1px solid black", padding: "4px 8px" }}>
                    PROCESSING FEES
                  </td>
                  <td style={{ border: "1px solid black", padding: "4px 8px" }}>
                    <input
                      type="number"
                      value={dropdownData[0]?.processing || ""}
                      name="processing"
                      onChange={handleChange}
                    />
                  </td>
                </tr>

                <tr>
                  <td style={{ border: "1px solid black", padding: "4px 8px" }}>
                    TENDER FEES
                  </td>
                  <td style={{ border: "1px solid black", padding: "4px 8px" }}>
                    <input
                      type="number"
                      value={dropdownData[0]?.tender || ""}
                      name="tender"
                      onChange={handleChange}
                    />
                  </td>
                </tr>

                <tr>
                  <td
                    style={{
                      border: "1px solid black",
                      padding: "4px 8px",
                      fontWeight: "bold",
                      backgroundColor: "#f5c6cb",
                    }}
                  >
                    TOTAL
                  </td>
                  <td style={{ border: "1px solid black", padding: "4px 8px" }}>
                    <input type="number" value={TotalAmount1 || 0} readOnly />
                  </td>
                </tr>

                <tr>
                  <td
                    style={{
                      border: "1px solid black",
                      padding: "4px 8px",
                      fontWeight: "bold",
                      backgroundColor: "#f5c6cb",
                    }}
                  >
                    BANK BALANCE
                  </td>
                  <td style={{ border: "1px solid black", padding: "4px 8px" }}>
                    <input type="number" value={dropdownData[0]?.Balance || 0} readOnly />
                  </td>
                </tr>

                <tr>
                  <td
                    style={{
                      border: "1px solid black",
                      padding: "4px 8px",
                      fontWeight: "bold",
                      backgroundColor: "#f5c6cb",
                    }}
                  >
                    REMAINING BALANCE
                  </td>
                  <td style={{ border: "1px solid black", padding: "4px 8px" }}>
                    <input type="number" value={TotalLedgerAmount || 0} readOnly />
                  </td>
                </tr>
              </tbody>
            </table>
          </ModalBody>

          <ModalFooter>
            <Button
              style={{
                padding: "5px 15px",
                backgroundColor: "#4CAF50",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
              onClick={handlebtn5}
            >
              SAVE
            </Button>

            <Button color="secondary" onClick={toggleFees}>
              Close
            </Button>
          </ModalFooter>
        </Modal>

      </div>
    </>
  );
};
export default TenderSecurityReceived;
