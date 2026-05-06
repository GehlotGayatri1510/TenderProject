import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { API_WEB_URLS } from "../../constants/constAPI";
import {
  Fn_FillListData,
  Fn_AddEditData,
  Fn_GetReport,
} from "../../store/Functions";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import TenderTable from "./TenderTable";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const ViewLabourSentVerify = ({ HeaderState }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [tenderArray, setTenderArray] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [modal2, setModal2] = useState(false);
  const toggleModal = () => setModal2(!modal2);
  const [F_LabourJoiningMaster, setF_LabourJoiningMaster] = useState(null);
  const [state, setState] = useState({
    id: 0,
    BankArray: [],
    LedgerArray: [],
    LedgerGroupArray: [],
    AmountDetails: [],
    crAmount: "",
    Remarks: "",
    PaymentType: "",
    BalType: "",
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
    BalanceMethod: [
      {
        Id: 1,
        Name: "Add",
      },
      {
        Id: 2,
        Name: "Less",
      },
    ],
    AmtDetails: [],
    formData: {},
    WorkerDetails: [],
    isProgress: true,
  });

  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/TenderUserLogLabourMaster";
  const API_URL_Update = `${API_WEB_URLS.NewLabourUpdate}/0/token`;
  const API_URL_GET = `${API_WEB_URLS.ViewLabourSalaryMaster}/0/token`;

  const [dropdownData, setDropdownData] = useState([]);
  const [TotalLedgerAmount, setTotalLedgerAmount] = useState(0);
  const [modalBank, setModalBank] = useState(false);
  const [selectedDropdown, setSelectedDropdown] = useState("");
  const [TotalAmount, setTotalAmount] = useState(null);
  const [modalamt, setModalamt] = useState(false);
  const toggleAmount = () => setModalamt(!modalamt);
  const [userName, setUserName] = useState("");
  const [paymentRow, setPaymentRow] = useState({});
  const API_URL_GETBAL = API_WEB_URLS.GetBalanceUsers + "/0/token";
  const API_URL_SAVEAMT = `${API_WEB_URLS.VoucherH}/0/token`;
  const API_URL14 = API_WEB_URLS.MASTER + "/0/token/GetUserMaster";
  const API_URL5 = API_WEB_URLS.MASTER + "/0/token/GetLabourVoucherHMaster";
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/GetLedgerGroupMaster";
  const API_URL10 = API_WEB_URLS.MASTER + "/0/token/LedgerGroupSuperMaster";
  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/LabourLedgerMaster";

  useEffect(() => {
    let vformData = new FormData();
    vformData.append("Id", 0);
    vformData.append("F_FirmMaster", HeaderState.F_FirmMaster);
    vformData.append("F_PartnerMaster", HeaderState.F_PartnerMaster);
    vformData.append("F_PostMaster", 67);

    Fn_GetReport(
      dispatch,
      setTenderArray,
      "tenderData",
      API_URL_GET,
      { arguList: { id: 0, formData: vformData } },
      true
    );
  }, [dispatch]);

  const handleWorker = (row) => {
    toggleWorker();
    Fn_FillListData(
      dispatch,
      setState,
      "WorkerDetails",
      API_URL2 + "/Id/" + row.Id
    );
  };

  const handleLedger = async (row) => {
    await Fn_FillListData(
      dispatch,
      setState,
      "AmtDetails",
      API_URL11 + "/Id/" + row.Id
    );
    toggleModal();
  };

  const handleRowSelection = (rowIndex) => {
    setSelectedRows((prev) => {
      if (prev.includes(rowIndex)) {
        return prev.filter((i) => i !== rowIndex);
      } else {
        return [...prev, rowIndex];
      }
    });
  };

  const handlebtn1 = async () => {
    if (selectedRows.length === 0) {
      alert("Please select at least one row");
      return;
    }

    const IdsString = selectedRows
      .map((index) => tenderArray[index]?.Id)
      .filter(Boolean)
      .join(",");

    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 69);
    formData.append("UserId", obj.Id);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData } },
      API_URL_Update,
      true,
      "tenderArray",
      navigate,
      "#"
    );
    window.location.reload();
  };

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
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleAmtChange = (e) => {
    const { name, value } = e.target;
    setDropdownData((prevData) => {
      const updatedData = [...prevData];
      updatedData[0] = { ...updatedData[0], [name]: value };
      return updatedData;
    });

    if (name === "crAmount") {
      const bankBalance = Number(dropdownData[0]?.Balance || 0);
      const amount = Number(value || 0);
      setTotalLedgerAmount(bankBalance - amount);
    }
  };

  const handleDropdownChange = (e) => {
    const { value } = e.target;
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

  const toggleBank = (row) => {
    setModalBank(!modalBank);
    setSelectedRows(row.Id);
    setTotalAmount(row.Amount);
    setPaymentRow(row);
    setF_LabourJoiningMaster(row.Id);

    if (!state.BankArray || state.BankArray.length === 0) {
      console.error("BankArray is empty.");
      return;
    }

    const bankArrayId = state.BankArray[0]?.Id || "";
    Fn_FillListData(
      dispatch,
      setState,
      "FillArray",
      `${API_URL5}/${bankArrayId}/${row.Id}`
    );

    setState((prevState) => ({
      ...prevState,
      id: row.Id,
      selectedBankId: bankArrayId,
    }));
  };

  const handleAmountSubmit = async () => {
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    const bankArrayId = state.BankArray[0]?.Id || "";
    const formData = new FormData();
    formData.append("VoucherDate", dropdownData[0]?.VoucherDate || "");
    formData.append("Amount", state.crAmount);
    formData.append("UserId", obj.Id);
    formData.append("F_LedgerMasterDr", selectedDropdown);
    formData.append("F_LedgerMasterCr", paymentRow.F_LedgerMaster);
    formData.append("F_VoucherTypeMaster", 9);
    formData.append("Charges", dropdownData[0]?.Charges || "");
    formData.append("F_LedgerMaster", bankArrayId);
    formData.append("AmtType", "PAYMENT SENT");
    formData.append("F_LabourJoiningMaster", F_LabourJoiningMaster);
    formData.append("PaymentType", state.PaymentType);
    formData.append("Remarks", state.Remarks);

    if (state.PaymentType === "3") {
      formData.append("ChequeNo", state.ChequeNo || "");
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
  };

  return (
    <div className="page-content">
      <div style={{ marginTop: "-70px" }}>
        <Breadcrumbs
          title="VIEW LABOUR PAYMENT SENT"
          breadcrumbItem="VIEW LABOUR PAYMENT SENT"
        />

        <div style={{ overflowX: "auto" }}>
          <TenderTable
            data={tenderArray}
            headerBgColor="#f8d7da"
            SerialNoColor="#C6EBC5"
            handleWorker={handleWorker}
            toggleBank={toggleBank}
            handleRowSelection={handleRowSelection}
            handleLedger={handleLedger}
          />
        </div>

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
              onClick={() => {
                if (selectedRows.length === 1) {
                  const selectedRow = tenderArray[selectedRows[0]];
                  toggleBank(selectedRow);
                } else {
                  alert("Please select exactly one row");
                }
              }}
            >
              <span>SEND TO FINISH SALARY RECORD</span>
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

        <Modal isOpen={modal2} toggle={toggleModal} size="lg">
          <ModalHeader
            toggle={toggleModal}
            style={{ backgroundColor: "#C6EBC5", color: "white" }}
          >
            <i className="fas fa-users me-2"></i> View Ledger
          </ModalHeader>
          <ModalBody className="p-4">
            {state.AmtDetails.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-bordered table-hover">
                  <thead>
                    <tr>
                      <th style={{ backgroundColor: "#f8d7da" }}>Date</th>
                      <th style={{ backgroundColor: "#f8d7da" }}>Particular</th>
                      <th style={{ backgroundColor: "#f8d7da" }}>Amount</th>
                      <th style={{ backgroundColor: "#f8d7da" }}>Date</th>
                      <th style={{ backgroundColor: "#f8d7da" }}>Particular</th>
                      <th style={{ backgroundColor: "#f8d7da" }}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.AmtDetails.map((amt) => (
                      <tr key={amt.Id}>
                        <td>{amt.Date}</td>
                        <td>{amt.Month}</td>
                        <td>{amt.FixSalary}</td>
                        <td>{amt.VoucherDate}</td>
                        <td>{amt.Particular}</td>
                        <td>{amt.Amount}</td>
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
            <Button color="secondary" onClick={toggleModal}>
              <i className="fas fa-times me-1"></i> Close
            </Button>
          </ModalFooter>
        </Modal>

        <Modal isOpen={modalBank} toggle={toggleBank} size="lg">
          <ModalHeader
            toggle={toggleBank}
            style={{ backgroundColor: "#C6EBC5", color: "white" }}
          >
            <i className="fas fa-users me-2"></i>LESS BALANCE
          </ModalHeader>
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
                    <tr>
                      <th
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#f8d7da",
                        }}
                      >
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
                    </tr>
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
                        {state.UserArray[0]?.Name}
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
                        AMOUNT CHARGES
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        <input
                          name="Charges"
                          type="number"
                          value={dropdownData[0]?.Charges || ""}
                          onChange={handleAmtChange}
                        />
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
                        CR AMOUNT
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
                        }}
                      >
                        <input
                          name="crAmount"
                          type="number"
                          value={state.crAmount}
                          onChange={handleChange}
                        />
                      </td>
                      <td
                        style={{
                          border: "1px solid black",
                          padding: "8px",
                          backgroundColor: "#cce5ff",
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
                        <input
                          name="Remarks"
                          type="text"
                          value={state.Remarks}
                          onChange={handleChange}
                        />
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
                        <Input
                          type="select"
                          name="PaymentType"
                          value={state.PaymentType}
                          onChange={handleChange}
                        >
                          <option value="">Select</option>
                          {state.PaymentMethod &&
                            state.PaymentMethod.map((option) => (
                              <option key={option.Id} value={option.Id}>
                                {option.Name}
                              </option>
                            ))}
                        </Input>

                        {state.PaymentType === "3" && (
                          <div style={{ marginTop: "10px" }}>
                            <Label for="ChequeNo">Cheque No.</Label>
                            <Input
                              type="text"
                              id="ChequeNo"
                              name="ChequeNo"
                              value={state.ChequeNo || ""}
                              onChange={handleChange}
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
                            SEND TO FINISH SALARY RECORD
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
            <Button color="secondary" onClick={toggleBank}>
              Close
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    </div>
  );
};

export default ViewLabourSentVerify;
