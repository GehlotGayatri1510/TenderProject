import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import TenderTable from "./TenderTable";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";

//PAYENT DEMAND

const TenderSecurity2 = ({ HeaderState }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [selectedRows, setSelectedRows] = useState([]);
  const [modalview, setModalview] = useState(false);
  const [tenderArray, settenderarray] = useState([]);
  const [state, setState] = useState({
    id: 0,
    WorkerDetails: [],
    F_FirmMaster: "",
    F_PartnerMaster: "",
    FillArray: [],
    F_TenderFileMaster: "",
    AmtArray: [],
    formData: {},
    isProgress: true,
  });
  const [securityObj, setsecurityObj] = useState({
    FirmAmount: 0,
    PartnerAmount: 0,
    TotalAmount: 0,
    F_FirmMaster: "",
    F_PartnerMaster: "",
  });
  const [rowObj, setrowObj] = useState(null);

  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/paymentdemanddata2";
  const API_URL_Update = `${API_WEB_URLS.NewTenderUpdate}/0/token`;
  const API_URL_Verify = `${API_WEB_URLS.VerifyLedgerSecurity}/0/token`;

  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/GetTenderfilemasterl";

  useEffect(() => {
    if (rowObj?.Id) {
      Fn_FillListData(
        dispatch,
        setState,
        "FillArray",
        API_URL2 + "/Id/" + rowObj.Id
      );
    }
  }, [rowObj]);

  useEffect(() => {
    Fn_FillListData(dispatch, settenderarray, "gridData", `${API_URL1}/Id/31`);
  }, []);

  const toggleView = (row) => {
    console.log("row", row);

    setrowObj(row);
    setsecurityObj((prevstate) => ({
      ...prevstate,
      TotalAmount: row["SECURITY DEPOSIT 2"],
    }));
    setState((prevState) => ({
      ...prevState,
      id: row.Id,
    }));
    setModalview(!modalview);
  };

  const getCommaSeparatedIds = () =>
    selectedRows
      .map((index) => tenderArray[index]?.Id)
      .filter(Boolean)
      .join(",");

  const handlebtn1 = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return; // Stop execution if no rows are selected
    }

    const IdsString = getCommaSeparatedIds();
    console.log(IdsString);
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 32);
    formData.append("UserId", obj.Id);
    formData.append("PaymentSent", true);
    formData.append("WorkStatus", true);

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

  const handlebtn2 = () => {
    if (
      !HeaderState ||
      !HeaderState.F_FirmMaster ||
      !HeaderState.F_PartnerMaster
    ) {
      console.error("HeaderState is undefined or missing properties");
      return;
    }

    const Amount = securityObj.TotalAmount;
    console.log(Amount, "Amount");

    const str =
      "Security Deposit 2" +
      "~" +
      HeaderState.F_FirmMaster +
      "~" +
      (state.FillArray &&
      state.FillArray.length > 0 &&
      state.FillArray[0]?.FirmAmount
        ? state.FillArray[0].FirmAmount
        : securityObj.FirmAmount || "") +
      "~" +
      HeaderState.F_PartnerMaster +
      "~" +
      (state.FillArray &&
      state.FillArray.length > 0 &&
      state.FillArray[0]?.PartnerAmount
        ? state.FillArray[0].PartnerAmount
        : securityObj.PartnerAmount || "") +
      "~" +
      securityObj.TotalAmount +
      "@";

    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("TenderFileMasterLData", str);
    formData.append("F_TenderFileMaster", rowObj.Id);
    formData.append("Amount", 0);
    formData.append("SecurityDeposit2", Amount);
    formData.append("UserId", obj.Id);

    Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData } },
      API_URL_Verify,
      true,
      "NewTender",
      navigate,
      "#"
    );
    // toggleView();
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

  return (
    <>
      <div style={{ marginTop: "20px" }}>
        <Breadcrumbs
          title="SECURITY AMOUNT"
          breadcrumbItem="SECURITY AMOUNT"
        />
        {tenderArray.length > 0 && (
          <TenderTable
            data={tenderArray}
            headerBgColor="#f8d7da"
            SerialNoColor="#C6EBC5"
            handleRowSelection={handleRowSelection}
            handleWorker={handleWorker}
            toggleView={toggleView}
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
              onClick={() => {
                if (selectedRows.length === 1) {
                  const selectedRow = tenderArray[selectedRows[0]];
                  console.log("Selected row:", selectedRow);
                  setrowObj(selectedRow);
                  setsecurityObj((prevstate) => ({
                    ...prevstate,
                    TotalAmount: selectedRow["SECURITY DEPOSIT 2"],
                  }));

                  setState((prevState) => ({
                    ...prevState,
                    id: selectedRow.Id,
                  }));
                  setModalview(true);
                } else {
                  alert("Please select exactly one row");
                }
              }}
            >
              <span>
                SENT TO PAYMENT SENT &  VIEW PAYMENT
              </span>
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

        <Modal size="xl" isOpen={modalview} toggle={toggleView}>
          <ModalHeader
            style={{
              border: "1px solid black",
              padding: "8px",
              backgroundColor: "#f8d7da",
            }}
            toggle={toggleView}
          >
           Ledger-123
          </ModalHeader>
          <ModalBody>
            <table style={{ borderCollapse: "collapse" }}>
              <thead>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  PARTICULAR
                </th>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  PARTNER AMOUNT CR.
                </th>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  FIRM AMOUNT CR.
                </th>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  TOTAL AMOUNT
                </th>
              </thead>

              <tbody
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  backgroundColor: "#cce5ff",
                }}
              >
                <tr
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  <td>SECURITY DEPOSIT 2</td>

                  <td>
                    {state.FillArray?.length > 0 ? (
                      <input
                        type="text"
                        value={state.FillArray[0]?.PartnerAmount}
                        readOnly
                      />
                    ) : (
                      <input
                        type="number"
                        value={securityObj.PartnerAmount || 0}
                        name="SPartnerAmt"
                        onChange={(e) => {
                          setsecurityObj((prevstate) => ({
                            ...prevstate,
                            PartnerAmount: e.target.value,
                          }));
                        }}
                      />
                    )}
                  </td>

                  <td>
                    {state.FillArray?.length > 0 ? (
                      <input
                        type="text"
                        value={state.FillArray[0]?.FirmAmount}
                        readOnly
                      />
                    ) : (
                      <input
                        type="number"
                        value={securityObj.FirmAmount || 0}
                        name="EFirmAmt"
                        onChange={(e) => {
                          setsecurityObj((prevstate) => ({
                            ...prevstate,
                            FirmAmount: e.target.value,
                          }));
                        }}
                      />
                    )}
                  </td>

                  <td>
                    <span>{securityObj.TotalAmount}</span>
                  </td>
                </tr>

                <tr
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#cce5ff",
                  }}
                >
                  <td>TOTAL</td>
                  <td></td>
                  <td></td>
                  <td>
                    <span>{securityObj.TotalAmount}</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <ModalFooter>
              <Button
                color="primary"
                onClick={() => {
                  const firmAmount = Number(securityObj?.FirmAmount || 0);
                  const partnerAmount = Number(securityObj?.PartnerAmount || 0);
                  const totalAmount = Number(securityObj?.TotalAmount || 0);
                
                  if (firmAmount + partnerAmount !== totalAmount) {
                    alert("The amounts do not match.");
                    return;
                  }
                
                  handlebtn2();
                }}
              >
                SAVE
              </Button>

              <Button color="primary" onClick={handlebtn1}>
                (SENT TO PAYMENT SENT) & (SENT FOR TENDER SECURITY DEPOSIT)
              </Button>

              <Button color="secondary" onClick={toggleView}>
                Close
              </Button>
            </ModalFooter>
          </ModalBody>
        </Modal>
      </div>
    </>
  );
};
export default TenderSecurity2;
