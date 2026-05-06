import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import TenderTable from "./TenderTable";
import {
  Fn_FillListData,
  Fn_AddEditData,
  Fn_GetReport,
} from "../../store/Functions";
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

const TenderSearch = ({ tenderArray, headerState }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [modal, setModal] = useState(false);
  // const toggleModal = () => setModal(!modal);
  const [tenderData, settenderData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [state, setState] = useState({
    id: 0,
    FileNo: [],
    PortalArray: [],
    CityArray: [],
    DepartmentArray: [],
    PartnerArray: [],
    FirmArray: [],
    ParticularArray: [],
    WorkArray: [],
    OnlineArray: [],
    WorkerDetails: [],
    formData: {},
    isProgress: true,
  });

  const [newRow, setNewRow] = useState({
    Id: 1,
    TenderId: "",
    F_CityMaster: "",
    F_WorkTypeMaster: "",
    TenderValue: "",
    F_PortalMaster: "",
    F_FileMaster: "",
    ProcessingFees: "",
    TenderFees: "",
    F_OnlineOfflineGEM: "",
    UserId: "",
    FileNo: "",
    WorkingDays: "",
    SubmitLastDate: "",
    SubmitCopyLastDate: "",
    TenderCopyScan: "",
    TenderSearchForm: "",
    ProcessingScan: "",
    TenderFeesScan: "",
    EMDScan: "",
    AllDD_SlipScan: "",
  });

  const API_URL_Update = `${API_WEB_URLS.NewTenderUpdate}/0/token`;
  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/TenderFighttMaster";
  const API_URL_GET = `${API_WEB_URLS.GetTenderFight}/0/token`;
  const API_URL_FightUpdate = `${API_WEB_URLS.UpdateTenderFightMaster}/0/token`;
  const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/PortalMaster`;
  const API_URL3 = `${API_WEB_URLS.MASTER}/0/token/CityMaster`;
  const API_URL4 = `${API_WEB_URLS.MASTER}/0/token/TenderDepartmentMaster`;
  const API_URL9 = `${API_WEB_URLS.MASTER}/0/token/WorkTypeMaster`;
  const API_URL10 = `${API_WEB_URLS.MASTER}/0/token/onlineofflinegem`;

  useEffect(() => {
    const fetchData = async () => {
      try {
        await Promise.all([
          Fn_FillListData(
            dispatch,
            setState,
            "PortalArray",
            `${API_URL2}/Id/0`
          ),

          Fn_FillListData(
            dispatch,
            setState,
            "OnlineArray",
            `${API_URL10}/Id/0`
          ),

          Fn_FillListData(dispatch, setState, "WorkArray", `${API_URL9}/Id/0`),

          Fn_FillListData(
            dispatch,
            setState,
            "DepartmentArray",
            `${API_URL4}/Id/0`
          ),

          Fn_FillListData(dispatch, setState, "CityArray", `${API_URL3}/Id/0`),
        ]);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [dispatch]);

  const toggleModal = (row) => {
    //console.log('row', row.Id)
    Fn_FillListData(
      dispatch,
      setState,
      "FillArray",
      API_URL1 + "/Id/" + row.Id
    );
    setState((prevState) => ({
      ...prevState,
      id: row.Id,
    }));
    setModal(!modal);
  };

  useEffect(() => {
    // Corrected variable name from 'headerstate' to 'headerState'
    if (headerState && headerState.F_PostMaster == 70) {
      console.log("HeaderState.F_PostMaster", headerState.F_PostMaster); // Corrected variable name

      let vformData = new FormData();
      vformData.append("F_FirmMaster", headerState.F_FirmMaster || 0);
      vformData.append("F_PartnerMaster", headerState.F_PartnerMaster || 0);
      vformData.append("F_PostMaster", 70);

      Fn_GetReport(
        dispatch,
        settenderData,
        "gridData",
        API_URL_GET,
        { arguList: { id: 0, formData: vformData } },
        true
      );
    }
  }, [headerState]);

  const getCommaSeparatedIds = () =>
    selectedRows
      .map((index) => tenderArray[index]?.Id)
      .filter(Boolean)
      .join(",");  
      
    const handleFormSubmit = async (row) => {
    // const headerState = props.headerState;
    const obj = JSON.parse(localStorage.getItem("YesBank"));

    // if (!headerState || !headerState.F_FirmMaster || !headerState.F_PartnerMaster || !headerState.F_PostMaster) {
    //   alert("Missing required header state values");
    //   console.log(headerState.F_FirmMaster, 'firm', headerState.F_PartnerMaster, 'partner' )
    //   return;
    // }

    let dueCount = 0;
    const formData = new FormData();

    const appendIfValid = (key, value) => {
      if (value !== null && value !== undefined && value !== "") {
        formData.append(key, value);
      } else {
        dueCount += 1;
      }
    };
    // const data = { ...newRow, UserId: obj.Id, F_PostMaster: 12 };
    // const formData = createFormData(data);
    console.log("row", row.Id);

    appendIfValid(
      "TenderId",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].T_ID
        ? state.FillArray[0].T_ID
        : newRow.TenderId || ""
    );
    appendIfValid(
      "F_CityMaster",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].CM
        ? state.FillArray[0].CM
        : newRow.F_CityMaster || ""
    );
    appendIfValid(
      "F_WorkTypeMaster",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].WTM
        ? state.FillArray[0].WTM
        : newRow.F_WorkTypeMaster || ""
    );
    appendIfValid(
      "F_TenderDepartment",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].TM
        ? state.FillArray[0].TM
        : newRow.TM || ""
    );
    appendIfValid(
      "F_PortalMaster",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].PMM
        ? state.FillArray[0].PMM
        : newRow.F_PortalMaster || ""
    );
    appendIfValid(
      "TenderValue",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].T_Amt
        ? state.FillArray[0].T_Amt
        : newRow.TenderValue || ""
    );
    appendIfValid(
      "ProcessingFees",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].PFees
        ? state.FillArray[0].PFees
        : newRow.ProcessingFees || ""
    );
    appendIfValid(
      "TenderFees",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].TF
        ? state.FillArray[0].TF
        : newRow.TenderFees || ""
    );
    appendIfValid(
      "EMDAmt",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].EMD_Amt
        ? state.FillArray[0].EMD_Amt
        : newRow.EMDAmt || ""
    );
    appendIfValid(
      "F_OnlineOfflineGEM",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].OM
        ? state.FillArray[0].OM
        : newRow.F_OnlineOfflineGEM || ""
    );
    appendIfValid(
      "SubmitLastDate",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].CopyLast_date
        ? state.FillArray[0].CopyLast_date
        : newRow.SubmitLastDate || ""
    );
    appendIfValid(
      "SubmitCopyLastDate",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].hardcopydate
        ? state.FillArray[0].hardcopydate
        : newRow.SubmitCopyLastDate || ""
    );
    appendIfValid(
      "TenderLastDateOnline",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].OnlineLastDate
        ? state.FillArray[0].OnlineLastDate
        : newRow.TenderLastDateOnline || ""
    );
    appendIfValid(
      "AllDD_SlipScan",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].DD_SlipSCAN
        ? state.FillArray[0].DD_SlipSCAN
        : newRow.AllDD_SlipScan || ""
    );
    appendIfValid(
      "TenderFeesScan",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].TFSCAN
        ? state.FillArray[0].TFSCAN
        : newRow.TenderFeesScan || ""
    );
    appendIfValid(
      "EMDScan",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].EMD_SCAN
        ? state.FillArray[0].EMD_SCAN
        : newRow.EMDScan || ""
    );
    appendIfValid(
      "TenderCopyScan",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].Copy_Scan
        ? state.FillArray[0].Copy_Scan
        : newRow.TenderCopyScan || ""
    );
    appendIfValid(
      "TenderSearchForm",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].Search_Form
        ? state.FillArray[0].Search_Form
        : newRow.TenderSearchForm || ""
    );
    appendIfValid(
      "ProcessingScan",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].Processing_Scan
        ? state.FillArray[0].Processing_Scan
        : newRow.ProcessingScan || ""
    );
    appendIfValid(
      "WorkingDays",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].days
        ? state.FillArray[0].days
        : newRow.WorkingDays || ""
    );

    formData.append("UserID", obj.Id);
    formData.append("F_PostMaster", 70);
    formData.append("DuePoint", dueCount);

    formData.append("Id", state.id);

    try {
      await Fn_AddEditData(
        dispatch,
        setState,
        { arguList: { id: state.id || 0, formData } },
        API_URL_FightUpdate,
        true,
        "NewTender",
        navigate,
        "#"
      );
      settenderData((prev) => [...prev, newRow]);

      toggleModal();
      window.location.reload();
    } catch (error) {
      console.error("Error in form submission:", error);
    }
  };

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
    formData.append("F_PostMasterTo", 78);
    formData.append("UserId", obj.Id);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData } },
      API_URL_Update,
      true,
      "NewTender",
      navigate,
      "#"
    );
    window.location.reload();
  };

  const handlebtn2 = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return; // Stop execution if no rows are selected
    }
    const IdsString = getCommaSeparatedIds();
    console.log(IdsString);
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 13);
    formData.append("UserId", obj.Id);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData } },
      API_URL_Update,
      true,
      "NewTender",
      navigate,
      "#"
    );
    window.location.reload();
  };

  const handlebtn3 = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return; // Stop execution if no rows are selected
    }
    const IdsString = getCommaSeparatedIds();
    console.log(IdsString);
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 12);
    formData.append("UserId", obj.Id);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData } },
      API_URL_Update,
      true,
      "NewTender",
      navigate,
      "#"
    );
    window.location.reload();
  };

  const handleRowSelection = (index) => {
    setSelectedRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleInputChange = (e) => {
    let { name, value } = e.target;
    setNewRow({ ...newRow, [name]: value });
  };

  const handleFileInputChange = (e, type) => {
    const fileKey =
      type === 1
        ? "TenderSearchForm"
        : type === 2
        ? "TenderCopyScan"
        : type === 3
        ? "TenderFeesScan"
        : type === 4
        ? "ProcessingScan"
        : type === 5
        ? "EMDScan"
        : "AllDD_SlipScan";
    setNewRow({ ...newRow, [fileKey]: e.target.files[0] });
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

  const styles = {
    modalBody: {
      borderCollapse: "collapse",
      // width: "110%",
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

  return (
    <div style={{ marginTop: "20px" }}>
      <Breadcrumbs
        title="TENDER FIGHT SEARCH"
        breadcrumbItem="TENDER FIGHT SEARCH"
      />

      {tenderArray.length > 0 && (
        <TenderTable
          data={tenderArray}
          headerBgColor="#f8d7da"   
          handleRowSelection={handleRowSelection}
          handleWorker={handleWorker}
          toggleModal={toggleModal}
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
            onClick={handlebtn1}
          >
            <span>SEND TO DUE TENDER WORK</span>
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </Button>

          <Button
            style={{ backgroundColor: "red", border: "none" }}
            className="d-flex align-items-center mt-2"
            onClick={handlebtn2}
          >
            <span>SEND TO TENDER DELETE</span>
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </Button>


          <Button
            style={{
              backgroundColor: "#3A7D44",
              border: "none",
              color: "black",
            }}
            className="d-flex align-items-center mt-2"
            onClick={handlebtn3}
          >
            <span>GO BACK TO TENDER ALL SEARCH</span>
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </Button>
        </span>
      </div>

      <Modal isOpen={modal} toggle={toggleModal} size="lg">
        <ModalHeader toggle={toggleModal} style={{ backgroundColor: "#C6EBC5", color: "white" }}
        >
          <i className="fas fa-users me-2"></i>
          ADD NEW RECORD</ModalHeader>
        <ModalBody style={styles.modalBody}>
          <>
            <h3 style={styles.header}>
              <center>TENDER SEARCH FILE FORM </center>
            </h3>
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
                    {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].File_No}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>2</td>
                  <td style={styles.cell}>TENDER ID</td>
                  <td style={styles.cell}>
                    
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].T_ID ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].T_ID}
                        disabled
                      />
                    ) : (
                      <Input
                        onChange={handleInputChange}
                        type="text"
                        name="TenderId"
                        value={newRow.TenderId || ""}
                        style={{
                          borderColor:"red"  
                        }}
                      />
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>3</td>
                  <td style={styles.cell}>TENDER WORK</td>
                  <td style={styles.cell}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginRight: "5px",
                      }}
                    >
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].WTM ? (
                        <Input
                          type="text"
                          value={
                            state.FillArray[0].WTM ? state.FillArray[0].WORK : 0
                          }
                          disabled
                        />
                      ) : (
                        <Input
                          name="F_WorkTypeMaster"
                          value={newRow.F_WorkTypeMaster || ""}
                          onChange={handleInputChange}
                          type="select"
                           style={{
                          borderColor:"red"  
                        }}
                        >
                          <option value="">Select</option>
                          {state.WorkArray &&
                            state.WorkArray.map((option) => (
                              <option key={option.Id} value={option.Id}>
                                {option.Name}
                              </option>
                            ))}
                        </Input>
                      )}
                    </div>
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>4</td>
                  <td style={styles.cell}>DEPARTMENT</td>
                  <td style={styles.cell}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginRight: "5px",
                      }}
                    >
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].TM ? (
                        <Input
                          type="text"
                          value={
                            state.FillArray[0].TM
                              ? state.FillArray[0].DEPARTMENT
                              : 0
                          }
                          disabled
                        />
                      ) : (
                        <Input
                          name="F_TenderDepartment"
                          value={newRow.F_TenderDepartment || ""}
                          onChange={handleInputChange}
                          type="select"
                          style={{
                            borderColor:"red"  
                          }}
                        >
                          <option value="">Select</option>
                          {state.DepartmentArray &&
                            state.DepartmentArray.map((option) => (
                              <option key={option.Id} value={option.Id}>
                                {option.Name}
                              </option>
                            ))}
                        </Input>
                      )}
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={styles.cell}>5</td>
                  <td style={styles.cell}>LOCATION</td>
                  <td style={styles.cell}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginRight: "5px",
                      }}
                    >
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].CM ? (
                        <Input
                          type="text"
                          value={
                            state.FillArray[0].CM
                              ? state.FillArray[0].LOCATION
                              : 0
                          }
                          disabled
                        />
                      ) : (
                        <Input
                          name="F_CityMaster"
                          value={newRow.F_CityMaster || ""}
                          onChange={handleInputChange}
                          type="select"
                          style={{
                            borderColor:"red"  
                          }}
                        >
                          <option value="">Select</option>
                          {state.CityArray &&
                            state.CityArray.map((option) => (
                              <option key={option.Id} value={option.Id}>
                                {option.Name}
                              </option>
                            ))}
                        </Input>
                      )}
                    </div>
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>6</td>
                  <td style={styles.cell}>TENDER VALUE</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].T_Amt ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].T_Amt}
                        disabled
                      />
                    ) : (
                      <Input
                        onChange={handleInputChange}
                        type="Number"
                        name="TenderValue"
                        value={newRow.TenderValue || 0}
                        style={{
                          borderColor:"red"  
                        }}
                      >
                        {" "}
                      </Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>7</td>
                  <td style={styles.cell}>WORKING DAYS</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].days ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].days}
                        disabled
                      />
                    ) : (
                      <Input
                        onChange={handleInputChange}
                        value={newRow.WorkingDays || 0}
                        name="WorkingDays"
                        type="number"
                        style={{
                          borderColor:"red"  
                        }}
                      ></Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>8</td>
                  <td style={styles.cell}>TENDER SEARCH FORM</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].Search_Form ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].Search_Form}
                        disabled
                      />
                    ) : (
                      <Input
                        type="file"
                        // value={newRow.TenderSearchForm}
                        name="TenderSearchForm"
                        onChange={(e) => handleFileInputChange(e, 1)}
                        style={{
                          borderColor:"red"  
                        }}
                      ></Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>9</td>
                  <td style={styles.cell}>EMD AMOUNT</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].EMD_Amt ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].EMD_Amt}
                        disabled
                      />
                    ) : (
                      <Input
                        onChange={handleInputChange}
                        type="number"
                        name="EMDAmt"
                        value={newRow.EMDAmt || 0}
                        style={{
                          borderColor:"red"  
                        }}
                      >
                        {" "}
                      </Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>10</td>
                  <td style={styles.cell}>EMD SCAN</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].EMD_SCAN ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].EMD_SCAN}
                        disabled
                      />
                    ) : (
                      <Input
                        type="file"
                        id="fileInput"
                        //value={newRow.TenderCopyScan}
                        name="EMDScan"
                        onChange={(e) => handleFileInputChange(e, 5)}
                        style={{
                          borderColor:"red"  
                        }}
                      ></Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>11</td>
                  <td style={styles.cell}>PROCESSING FEES</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].PFees ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].PFees}
                        disabled
                      />
                    ) : (
                      <Input
                        name="ProcessingFees"
                        value={newRow.ProcessingFees || 0}
                        onChange={handleInputChange}
                        type="number"
                        style={{
                          borderColor:"red"  
                        }}
                      >
                        {" "}
                      </Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>12</td>
                  <td style={styles.cell}>PROCESSING FEES SCAN</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].Processing_Scan ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].Processing_Scan}
                        disabled
                      />
                    ) : (
                      <Input
                        type="file"
                        id="fileInput"
                        //value={newRow.TenderCopyScan}
                        name="ProcessingScan"
                        onChange={(e) => handleFileInputChange(e, 4)}
                        style={{
                          borderColor:"red"  
                        }}
                      ></Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>13</td>
                  <td style={styles.cell}>TENDER FEES</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].TF ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].TF}
                        disabled
                      />
                    ) : (
                      <Input
                        type="number"
                        value={newRow.TenderFees || 0}
                        name="TenderFees"
                        onChange={handleInputChange}
                        style={{
                          borderColor:"red"  
                        }}
                      >
                        {" "}
                      </Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>14</td>
                  <td style={styles.cell}>TENDER FEES SCAN</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].TFSCAN ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].TFSCAN}
                        disabled
                      />
                    ) : (
                      <Input
                        type="file"
                        id="fileInput"
                        //value={newRow.TenderCopyScan}
                        name="TenderFeesScan"
                        onChange={(e) => handleFileInputChange(e, 3)}
                        style={{
                          borderColor:"red"  
                        }}
                      ></Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>15</td>
                  <td style={styles.cell}>TENDER COPY SCAN</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].Copy_Scan ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].Copy_Scan}
                        disabled
                      />
                    ) : (
                      <Input
                        type="file"
                        id="fileInput"
                        //value={newRow.TenderCopyScan}
                        name="TenderCopyScan"
                        onChange={(e) => handleFileInputChange(e, 2)}
                        style={{
                          borderColor:"red"  
                        }}
                      ></Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>16</td>
                  <td style={styles.cell}>ONLINE/OFFLINE</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].ON_OFF ? (
                      <Input
                        type="text"
                        value={
                          state.FillArray[0].OM ? state.FillArray[0].ON_OFF : 0
                        }
                        disabled
                      />
                    ) : (
                      <Input
                        name="F_OnlineOfflineGEM"
                        value={newRow.F_OnlineOfflineGEM || 0}
                        onChange={handleInputChange}
                        type="select"
                        style={{
                          borderColor:"red"  
                        }}
                      >
                        <option value="">Select</option>
                        {state.OnlineArray &&
                          state.OnlineArray.map((option) => (
                            <option key={option.Id} value={option.Id}>
                              {option.Name}
                            </option>
                          ))}
                      </Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>17</td>
                  <td style={styles.cell}>EPROC/SPPP/GEM/OTHER</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].Portal ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].Portal}
                        disabled
                      />
                    ) : (
                      <Input
                        name="F_PortalMaster"
                        value={newRow.F_PortalMaster || 0}
                        onChange={handleInputChange}
                        type="select"
                        style={{
                          borderColor:"red"  
                        }}
                      >
                        <option value="">Select</option>
                        {state.PortalArray &&
                          state.PortalArray.map((option) => (
                            <option key={option.Id} value={option.Id}>
                              {option.Name}
                            </option>
                          ))}
                      </Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>18</td>
                  <td style={styles.cell}>ONLINE TENDER SUBMIT LAST DATE</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].CopyLast_date ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].CopyLast_date}
                        disabled
                      />
                    ) : (
                      <Input
                        type="date"
                        value={newRow.SubmitLastDate || ""}
                        name="SubmitLastDate"
                        onChange={handleInputChange}
                        style={{
                          borderColor:"red"  
                        }}
                      ></Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>19</td>
                  <td style={styles.cell}>
                    TENDER SUBMIT WITH HARD COPY IN DEPARTMENT LAST DATE
                  </td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].hardcopydate ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].hardcopydate}
                        disabled
                      />
                    ) : (
                      <Input
                        type="date"
                        value={newRow.SubmitCopyLastDate || ""}
                        name="SubmitCopyLastDate"
                        onChange={handleInputChange}
                        style={{
                          borderColor:"red"  
                        }}
                      ></Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>20</td>
                  <td style={styles.cell}>ALL DD & SLIP SCAN</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].DD_SlipSCAN ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].DD_SlipSCAN}
                        disabled
                      />
                    ) : (
                      <Input
                        type="file"
                        id="fileInput"
                        //value={newRow.AllDD_SlipScan}
                        name="AllDD_SlipScan"
                        onChange={(e) => handleFileInputChange(e, 6)}
                        style={{
                          borderColor:"red"  
                        }}
                      ></Input>
                    )}
                  </td>
                </tr>

                <tr>
                  <td style={styles.cell}>21</td>
                  <td style={styles.cell}>TENDER LAST DATE ONLINE</td>
                  <td style={styles.cell}>
                    {state.FillArray &&
                    state.FillArray.length > 0 &&
                    state.FillArray[0].OnlineLastDate ? (
                      <Input
                        type="text"
                        value={state.FillArray[0].OnlineLastDate}
                        disabled
                      />
                    ) : (
                      <Input
                        type="date"
                        value={newRow.TenderLastDateOnline || ""}
                        name="TenderLastDateOnline"
                        onChange={handleInputChange}
                        style={{
                          borderColor:"red"  
                        }}
                      ></Input>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </>
        </ModalBody>
        <ModalFooter>
          <Button style={{
              backgroundColor: "#C6EBC5",
              color: "black",
              border: "none",
              fontWeight: "bold",
            }} onClick={handleFormSubmit}>
            Save
          </Button>
          <Button color="secondary" onClick={toggleModal}>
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
  );
};
export default TenderSearch;
