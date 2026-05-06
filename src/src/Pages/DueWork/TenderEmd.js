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

//PAYMENT DEMAND
const TenderEmd = ({ tenderArray, HeaderState }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [modalview, setModalview] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [emdObj, setEmdObj] = useState({
    FirmAmount: 0,
    PartnerAmount: 0,
    TotalAmount: 0,
    F_FirmMaster: "",
    F_PartnerMaster: "",
  });
  const [tenderObj, settenderObj] = useState({
    FirmAmount: 0,
    PartnerAmount: 0,
    TotalAmount: 0,
    F_FirmMaster: "",
    F_PartnerMaster: "",
  });
  const [processingObj, setprocessingObj] = useState({
    FirmAmount: 0,
    PartnerAmount: 0,
    TotalAmount: 0,
    F_FirmMaster: "",
    F_PartnerMaster: "",
  });
  const [rowObj, setrowObj] = useState(null);

  const [state, setState] = useState({
    id: 0,
    F_FirmMaster: "",
    F_PartnerMaster: "",
    AmtArray: [],
    WorkArray: [],
    WorkerDetails: [],
    FillArray: [],
    F_TenderFileMaster: "",
    formData: {},
    isProgress: true,
  });

  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
  const API_URL_Update = `${API_WEB_URLS.NewTenderUpdate}/0/token`;
  const API_URL_Verify = `${API_WEB_URLS.VerifyLedgerInsert}/0/token`;
  const API_URL9 = API_WEB_URLS.MASTER + "/0/token/PaymentDemandData";
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/GetTenderfilemasterl";

  useEffect(() => {
    if (rowObj?.Id) {
      Fn_FillListData(
        dispatch,
        setState,
        "FillArray",
        API_URL1 + "/Id/" + rowObj.Id
      );
    }
  }, [rowObj]);

  const toggleView = (row) => {
    console.log("row", row);

    setrowObj(row);
    setEmdObj((prevstate) => ({
      ...prevstate,
      TotalAmount: row["EMD AMOUNT"],
      FirmAmount: row["EMD AMOUNT"] / 2,
      PartnerAmount: row["EMD AMOUNT"] / 2
    }));
    setprocessingObj((prevstate) => ({
      ...prevstate,
      TotalAmount: row["PROCESSING FEES"],
      FirmAmount: row["PROCESSING FEES"] / 2,
      PartnerAmount: row["PROCESSING FEES"] / 2
    }));
    settenderObj((prevstate) => ({
      ...prevstate,
      TotalAmount: row["TENDER FEES"],
      FirmAmount: row["TENDER FEES"] / 2,
      PartnerAmount: row["TENDER FEES"] / 2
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

      

    let formData1 = new FormData();
    formData1.append("Ids", IdsString);
    formData1.append("F_PostMasterTo", 17);
    formData1.append("UserId", obj.Id);
    formData1.append("PaymentSent", true);
    formData1.append("WorkStatus", true);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData1 } },
      API_URL_Update,
      true,
      "NewTender",
      navigate,
      "#"
    );

    window.location.reload();
  };

  const handlebtn4 = () => {
    const Amount =
      emdObj.TotalAmount + processingObj.TotalAmount + tenderObj.TotalAmount;

    const str =
      "Emd" +
      "~" +
      HeaderState.F_FirmMaster +
      "~" +
      (state.FillArray &&
      state.FillArray.length > 0 &&
      state.FillArray[0]?.FirmAmount
        ? state.FillArray[0].FirmAmount
        : emdObj.FirmAmount || 0) +
      "~" +
      HeaderState.F_PartnerMaster +
      "~" +
      (state.FillArray &&
      state.FillArray.length > 0 &&
      state.FillArray[0]?.PartnerAmount
        ? state.FillArray[0].PartnerAmount
        : emdObj.PartnerAmount || 0) +
      "~" +
      emdObj.TotalAmount +
      "@Tender" +
      "~" +
      HeaderState.F_FirmMaster +
      "~" +
      (state.FillArray &&
      state.FillArray.length > 0 &&
      state.FillArray[1]?.FirmAmount
        ? state.FillArray[1].FirmAmount
        : tenderObj.FirmAmount || 0) +
      "~" +
      HeaderState.F_PartnerMaster +
      "~" +
      (state.FillArray &&
      state.FillArray.length > 0 &&
      state.FillArray[1]?.PartnerAmount
        ? state.FillArray[1].PartnerAmount
        : tenderObj.PartnerAmount || 0) +
      "~" +
      tenderObj.TotalAmount +
      "@Processing" +
      "~" +
      HeaderState.F_FirmMaster +
      "~" +
      (state.FillArray &&
      state.FillArray.length > 0 &&
      state.FillArray[2]?.FirmAmount
        ? state.FillArray[2].FirmAmount
        : processingObj.FirmAmount || 0) +
      "~" +
      HeaderState.F_PartnerMaster +
      "~" +
      (state.FillArray &&
      state.FillArray.length > 0 &&
      state.FillArray[2]?.PartnerAmount
        ? state.FillArray[2].PartnerAmount
        : processingObj.PartnerAmount || 0) +
      "~" +
      processingObj.TotalAmount +
      "@";

    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("TenderFileMasterLData", str);
    formData.append("F_TenderFileMaster", rowObj.Id);
    formData.append("Amount", Amount);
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
          title="EMD/PROCESSING FEES/TENDER FEES"
          breadcrumbItem="EMD/PROCESSING FEES/TENDER FEES"
        />
        
        
          <TenderTable
            data={tenderArray}
            //toggleView={toggleView}
            headerBgColor="#f8d7da"
            SerialNoColor="#C6EBC5"
            handleRowSelection={handleRowSelection}
            handleWorker={handleWorker}
          />
        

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
                  setEmdObj((prevstate) => ({
                    ...prevstate,
                    TotalAmount: selectedRow["EMD AMOUNT"],
                  }));
                  setprocessingObj((prevstate) => ({
                    ...prevstate,
                    TotalAmount: selectedRow["PROCESSING FEES"],
                  }));
                  settenderObj((prevstate) => ({
                    ...prevstate,
                    TotalAmount: selectedRow["TENDER FEES"],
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
              <span>SENT TO PAYMENT & VIEW PAYMENT</span>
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

        <Modal size="lg" isOpen={modalview} toggle={toggleView}>
          <ModalHeader
           toggle={toggleView}
             style={{ backgroundColor: "#C6EBC5", color: "white" }}
             >
               <i className="fas fa-users me-2"></i>
            Ledger
          </ModalHeader>
          <ModalBody>
            <table style={{ borderCollapse: "collapse" }}>
              <thead>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#f8d7da",
                  }}
                >
                  PARTICULAR
                </th>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#f8d7da",
                  }}
                >
                  {tenderArray?.[0]?.['PARTNER NAME'] || ''}
                </th>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#f8d7da",
                  }}
                >
                  {tenderArray?.[0]?.['FIRM NAME'] || ''}
                </th>
                <th
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    backgroundColor: "#f8d7da",
                  }}
                >
                  TOTAL AMOUNT
                </th>
              </thead>

              <tbody
                style={{
                  border: "1px solid black",
                  padding: "4px 8px",
                  
                }}
              >
                <tr
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    
                  }}
                >
                  <td>EMD</td>
                  <td>
                    {state.FillArray?.length > 0 ? (
                      <input
                        type="text"
                        value={state.FillArray[0].PartnerAmount}
                        readOnly
                      />
                    ) : (
                      <input
                        type="number"
                        value={emdObj.PartnerAmount || 0}
                        name="EFirmAmt"
                        onChange={(e) => {
                          setEmdObj((prevstate) => ({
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
                        value={state.FillArray[0].FirmAmount}
                        readOnly
                      />
                    ) : (
                      <input
                        type="number"
                        value={emdObj.FirmAmount || 0}
                        name="EPartnerAmt"
                        onChange={(e) => {
                          setEmdObj((prevstate) => ({
                            ...prevstate,
                            FirmAmount: e.target.value,
                          }));
                        }}
                      />
                    )}
                  </td>

                  <td>
                    <input
                      type="number"
                      value={emdObj.TotalAmount || 0}
                      name="ETotalAmt"
                      onChange={(e) => {
                        setEmdObj((prevstate) => ({
                          ...prevstate,
                          TotalAmount: e.target.value,
                        }));
                      }}
                    />
                  </td>
                </tr>

                <tr
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    
                  }}
                >
                  <td>TENDER FEES</td>
                  <td>
                    {state.FillArray?.length > 0 ? (
                      <input
                        type="text"
                        value={state.FillArray[1]?.PartnerAmount}
                        readOnly
                      />
                    ) : (
                      <input
                        type="number"
                        value={tenderObj.PartnerAmount || 0}
                        name="TPartnerAmt"
                        onChange={(e) => {
                          settenderObj((prevstate) => ({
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
                        value={state.FillArray[1]?.FirmAmount}
                        readOnly
                      />
                    ) : (
                      <input
                        type="number"
                        value={tenderObj.FirmAmount || 0}
                        name="TFirmAmt"
                        onChange={(e) => {
                          settenderObj((prevstate) => ({
                            ...prevstate,
                            FirmAmount: e.target.value,
                          }));
                        }}
                      />
                    )}
                  </td>

                  <td>
                    <input
                      type="number"
                      value={tenderObj.TotalAmount || 0}
                      name="TTotalAmt"
                      onChange={(e) => {
                        settenderObj((prevstate) => ({
                          ...prevstate,
                          TotalAmount: e.target.value,
                        }));
                      }}
                    />
                  </td>
                </tr>

                <tr
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                  
                  }}
                >
                  <td>PROCESSING FEES</td>

                  <td>
                    {state.FillArray?.length > 0 ? (
                      <input
                        type="text"
                        value={state.FillArray[2]?.PartnerAmount}
                        readOnly
                      />
                    ) : (
                      <input
                        type="number"
                        value={processingObj.PartnerAmount || 0}
                        name="PPartnerAmt"
                        onChange={(e) => {
                          setprocessingObj((prevstate) => ({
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
                        value={state.FillArray[2]?.FirmAmount}
                        readOnly
                      />
                    ) : (
                      <input
                        type="number"
                        value={processingObj.FirmAmount || 0}
                        name="PFirmAmt"
                        onChange={(e) => {
                          setprocessingObj((prevstate) => ({
                            ...prevstate,
                            FirmAmount: e.target.value,
                          }));
                        }}
                      />
                    )}
                  </td>

                  <td>
                    <input
                      type="number"
                      value={processingObj.TotalAmount || 0}
                      name="PTotalAmt"
                      onChange={(e) => {
                        setprocessingObj((prevstate) => ({
                          ...prevstate,
                          TotalAmount: e.target.value,
                        }));
                      }}
                    />
                  </td>
                </tr>

                <tr
                  style={{
                    border: "1px solid black",
                    padding: "4px 8px",
                    
                  }}
                >
                  <td>TOTAL</td>
                  <td>
                    <input
                      value={
                        (state.FillArray?.length > 0
                          ? state.FillArray.reduce((sum, item) => sum + Number(item.PartnerAmount || 0), 0)
                          : Number(emdObj.PartnerAmount || 0) + Number(tenderObj.PartnerAmount || 0) + Number(processingObj.PartnerAmount || 0))
                      }
                      readOnly
                    />
                  </td>
                  <td>
                    <input
                      value={
                        (state.FillArray?.length > 0
                          ? state.FillArray.reduce((sum, item) => sum + Number(item.FirmAmount || 0), 0)
                          : Number(emdObj.FirmAmount || 0) + Number(tenderObj.FirmAmount || 0) + Number(processingObj.FirmAmount || 0))
                      }
                      readOnly
                    />
                  </td>
                  <td>
                    <input
                      value={
                        emdObj.TotalAmount +
                        processingObj.TotalAmount +
                        tenderObj.TotalAmount
                      }
                      readOnly
                    />
                  </td>
                </tr>
              </tbody>
            </table>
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
                onClick={() => {
                  let errorMessage = "";

                  if (
                    Number(emdObj?.FirmAmount || 0 ) + Number(emdObj?.PartnerAmount || 0) !==
                    Number(emdObj?.TotalAmount || 0)
                  ) {
                    errorMessage +=
                      "EMD amounts do not match. \n";
                  }

                  if (
                    Number(processingObj?.FirmAmount || 0) +
                      Number(processingObj?.PartnerAmount || 0) !==
                    Number(processingObj?.TotalAmount || 0)
                  ) {
                    errorMessage +=
                      "Processing fees amounts do not match. \n";
                  }

                  if (
                    Number(tenderObj?.FirmAmount || 0) +
                      Number(tenderObj?.PartnerAmount || 0) !==
                    Number(tenderObj?.TotalAmount || 0)
                  ) {
                    errorMessage +=
                      "Tender fees amounts do not match. \n";
                  }

                  if (errorMessage) {
                    alert("The amounts do not match.");
                    return;
                  }

                  handlebtn4();
                }}
              >
                SAVE
              </Button>

 

              <Button style={{
              backgroundColor: "#3A7D44",
              border: "none",
              color: "black",
            }}  onClick={handlebtn1}>
                (SENT TO PAYMENT SENT) & (SENT FOR TENDER DD FINAL)
                <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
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
export default TenderEmd;
