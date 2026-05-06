import React, { useState, useEffect } from "react";
import NewTenderTable from "./NewTenderTable";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Fn_GetReport } from "../../store/Functions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Form,
  FormGroup,
  Label,
} from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Post_OldStartList = (props) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tenderData, setTenderData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [modal, setModal] = useState(false);
  const [modal1, setModal1] = useState(false);
  const [modal2, setModal2] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const toggleModal2 = () => setModal2(!modal2);

  const [departmentModal, setDepartmentModal] = useState(false);
  const [newDepartment, setNewDepartment] = useState("");
  const toggleDepartmentModal = () => {
    setDepartmentModal(!departmentModal);
  };
    const [errors, setErrors] = useState({});
    const [workModal, setWorkModal] = useState(false);
  const [newWork, setNewWork] = useState("");
  const toggleWorkModal = () => {
    setWorkModal(!workModal);
  };

  const [locationModal, setLocationModal] = useState(false);
  const [newLocation, setNewLocation] = useState("");
  const toggleLocationModal = () => {
    setLocationModal(!locationModal);
  };

  const [yearModal, setYearModal] = useState(false);
  const [newYear, setNewYear] = useState("");
  const toggleYearModal = () => {
    setYearModal(!yearModal);
  };
  const [state, setState] = useState({
    id: 0,
    WorkTypeArray: [],
    FillArray: [],
    FillArray1: [],
    YearArray: [],
    CityArray: [],
    DepartmentArray: [],
    WorkerDetails: [],
    F_TenderFileMasterH: null,
    FileArray: [],
    formData: {},
    isProgress: true,
  });

  const [newRow, setNewRow] = useState({
    Id: 1,
    F_YearMaster: "",
    F_CityMaster: "",
    F_TenderDepartment: "",
    F_WorkTypeMaster: "",
    F_FileMaster: "",
    Amount: "",
    file: "",
    Worker: "",
  });

  const API_URL = API_WEB_URLS.MASTER + "/0/token/WorkTypeMaster";
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/YearMaster";
  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/CityMaster";
  const API_URL3 = API_WEB_URLS.MASTER + "/0/token/FileMaster";
  const API_URL4 = API_WEB_URLS.MASTER + "/0/token/TenderDepartmentMaster";
  const API_URL9 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
  const API_URL10 = API_WEB_URLS.MASTER + "/0/token/NewTender_OldNo";
  const API_URL_SAVE = `${API_WEB_URLS.TenderFileMasterL}/0/token`;
  const API_URL_GET = `${API_WEB_URLS.GetTenderData}/0/token`;
  const API_URL_SAVED = `${API_WEB_URLS.TenderDepartmentMaster}/0/token`;
  const API_URL_SAVEL = `${API_WEB_URLS.CityMaster}/0/token`;
  const API_URL_SAVEW = `${API_WEB_URLS.WorkTypeMaster}/0/token`;
  const API_URL_SAVEY = `${API_WEB_URLS.YearMaster}/0/token`;
  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/DueTenderData";

  useEffect(() => {
    const HeaderState = props.HeaderState;
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    console.log("HeaderState", HeaderState);
    if (
      HeaderState &&
      HeaderState.F_PostMaster &&
      HeaderState.F_PostMaster > 0
    ) {
      let vformData = new FormData();
      vformData.append("F_FirmMaster", HeaderState.F_FirmMaster || 0);
      vformData.append("F_PartnerMaster", HeaderState.F_PartnerMaster || 0);
      vformData.append("F_PostMaster", HeaderState.F_PostMaster);
      vformData.append("UserId", obj.Id);
      Fn_GetReport(
        dispatch,
        setTenderData,
        "tenderData",
        API_URL_GET,
        { arguList: { id: 0, formData: vformData } },
        true
      );
    }
  }, [props.HeaderState]);

  useEffect(() => {
    Fn_FillListData(dispatch, setState, "WorkTypeArray", API_URL + "/Id/0");
    Fn_FillListData(dispatch, setState, "YearArray", API_URL1 + "/Id/0");
    Fn_FillListData(dispatch, setState, "CityArray", API_URL2 + "/Id/0");
    Fn_FillListData(dispatch, setState, "FileArray", API_URL3 + "/Id/0");
    Fn_FillListData(dispatch, setState, "DepartmentArray", API_URL4 + "/Id/0");
    Fn_FillListData(dispatch, setState, "FillArray", API_URL10 + "/Id/0");
  }, []);

  // Handle row selection
  const handleRowSelection = (index) => {
    setSelectedRows((prevSelectedRows) =>
      prevSelectedRows.includes(index)
        ? prevSelectedRows.filter((i) => i !== index)
        : [...prevSelectedRows, index]
    );
  };

  const toggleModal = (row) => {
    Fn_FillListData(
      dispatch,
      setState,
      "FillArray1",
      API_URL11 + "/Id/" + row.Id
    );
    setState((prevState) => ({
      ...prevState,
      id: row.Id,
    }));
    setModal(!modal);
  };

  // Handle new row form changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRow({ ...newRow, [name]: value });
  };

  const handleFileInputChange = (e) => {
    setNewRow({ ...newRow, file: e.target.files[0] });
  };

  const validateForm = () => {
    const newErrors = {};
  
    if (!newRow.F_YearMaster) newErrors.F_YearMaster = "Year is required.";
    if (!newRow.F_CityMaster) newErrors.F_CityMaster = "City is required.";
    if (!newRow.F_TenderDepartment) newErrors.F_TenderDepartment = "Department is required.";
    if (!newRow.F_WorkTypeMaster) newErrors.F_WorkTypeMaster = "Work Type is required.";
    if (!newRow.F_FileMaster) newErrors.F_FileMaster = "Amount Type is required.";
    if (!newRow.Amount) newErrors.Amount = "Amount is required.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };  
 
  const handleFormSubmit = async () => {
    if (!validateForm()) return;
    const { HeaderState } = props;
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
    appendIfValid("F_FirmMaster", HeaderState.F_FirmMaster || 0);
    appendIfValid("F_PartnerMaster", HeaderState.F_PartnerMaster || 0);
    appendIfValid("F_PostMaster", HeaderState.F_PostMaster || 0);
    appendIfValid("UserId", obj.Id);
    appendIfValid("F_YearMaster",  state.FillArray && state.FillArray.length > 0 && state.FillArray[0].YEAR
      ? state.FillArray[0].YEAR
      : newRow.F_YearMaster || "");

    appendIfValid("F_CityMaster",  state.FillArray && state.FillArray.length > 0 && state.FillArray[0].F_CityMaster
      ? state.FillArray[0].F_CityMaster
      : newRow.F_CityMaster || "");

      appendIfValid("F_TenderDepartment",  state.FillArray && state.FillArray.length > 0 && state.FillArray[0].F_TenderDepartment
        ? state.FillArray[0].F_TenderDepartment
        : newRow.F_TenderDepartment || "");

        appendIfValid("F_WorkTypeMaster",  state.FillArray && state.FillArray.length > 0 && state.FillArray[0].F_WorkTypeMaster
          ? state.FillArray[0].F_WorkTypeMaster
          : newRow.F_WorkTypeMaster || "");

          appendIfValid("F_FileMaster",  state.FillArray && state.FillArray.length > 0 && state.FillArray[0].F_FileMaster
            ? state.FillArray[0].F_FileMaster
            : newRow.F_FileMaster || "");
   
    appendIfValid("Amount",  state.FillArray && state.FillArray.length > 0 && state.FillArray[0].AMOUNT
      ? state.FillArray[0].AMOUNT
      : newRow.Amount || "");

      appendIfValid("File",  state.FillArray && state.FillArray.length > 0 && state.FillArray[0].FILE
        ? state.FillArray[0].FILE
        : newRow.file || "");
    appendIfValid("DuePoint", dueCount);

    try {
      await Fn_AddEditData(
        dispatch,
        setState,
        { arguList: { id: 0, formData: formData } },
        API_URL_SAVE,
        true,
        "TenderH",
        navigate,
        "#"
      );
      window.location.reload();

      if (newRow) {
        setTenderData((prevData) => [...prevData, newRow]);
      }
      toggleModal(newRow);
    } catch (error) {
      console.error("Error in form submission:", error);
    }
  };

  function getCommaSeparatedIds() {
    let selectedIds = selectedRows.map((index) => tenderData[index].Id);

    let commaSeparatedIds = selectedIds.join(",");
    return commaSeparatedIds;
  }

  // Handle btns of selected rows
  const handlebtn1 = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return; // Stop execution if no rows are selected
    }
    console.log(selectedRows);
    const IdsString = getCommaSeparatedIds();
    console.log("IdsString:", IdsString);
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 11);
    formData.append("UserId", obj.Id);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData } },
      API_URL_SAVE,
      true,
      "memberid",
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
    console.log(selectedRows);
    const IdsString = getCommaSeparatedIds();
    console.log("IdsString:", IdsString);
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 8);
    formData.append("UserId", obj.Id);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData } },
      API_URL_SAVE,
      true,
      "memberid",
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
    console.log(selectedRows);
    const IdsString = getCommaSeparatedIds();
    console.log("IdsString:", IdsString);
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 9);
    formData.append("UserId", obj.Id);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: formData } },
      API_URL_SAVE,
      true,
      "memberid",
      navigate,
      "#"
    );
    window.location.reload();
  };

  const handleWorker = (row) => {
    //  setWorkerDetails(row);
    toggleWorker();
    Fn_FillListData(
      dispatch,
      setState,
      "WorkerDetails",
      API_URL9 + "/Id/" + row.Id
    );
  };

  // Handle adding a new department
  const handleDepartmentSubmit = async () => {
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    const formData = new FormData();
    formData.append("UserId", obj.Id);
    formData.append("Name", newDepartment);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData } },
      API_URL_SAVED,
      true,
      "memberid"
    );
    setNewDepartment("");
    Fn_FillListData(dispatch, setState, "DepartmentArray", API_URL4 + "/Id/0");
  };

  const handleYearSubmit = async () => {
    const formData = new FormData();
    formData.append("Name", newYear);
    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData } },
      API_URL_SAVEY,
      true,
      "memberid"
    );
    setYearModal("");
    Fn_FillListData(dispatch, setState, "YearArray", `${API_URL1}/Id/0`);
  };

  const handleLocationSubmit = async () => {
    const formData = new FormData();
    formData.append("Name", newLocation);
    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData } },
      API_URL_SAVEL,
      true,
      "memberid"
    );
    setNewLocation("");
    Fn_FillListData(dispatch, setState, "CityArray", `${API_URL2}/Id/0`);
  };

  const handleWorkSubmit = async () => {
    const formData = new FormData();
    formData.append("Name", newWork);
    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData } },
      API_URL_SAVEW,
      true,
      "memberid"
    );
    setNewWork("");
    Fn_FillListData(dispatch, setState, "WorkTypeArray", `${API_URL}/Id/0`);
  };

  return (
    <div style={{ marginTop: "-50px" }}>
      <Breadcrumbs title="OLD START LIST" breadcrumbItem="OLD START LIST" />

      {tenderData.length > 0 && (
        <NewTenderTable
          data={tenderData}
          headerBgColor="#f8d7da"
          SerialNoColor="#C6EBC5"
          handleWorker={handleWorker}
          handleRowSelection={handleRowSelection}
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
        <span>
          <Button
            className="bg-success d-flex align-items-center"
            style={{ border: "none" }}
            onClick={toggleModal2}
          >
            <span>Add Row</span>
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </Button>
        </span>

        <span style={{ marginRight: "20px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "start",
              gap: "10px",
            }}
          >
            <Button
              style={{
                backgroundColor: "#3A7D44",
                border: "none",
                color: "black",
              }}
              className="d-flex align-items-center"
              onClick={() => handlebtn1()}
            >
              <span>SEND TO OLD END FINISH</span>
              <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
            </Button>

            <Button
              style={{
                backgroundColor: "#3A7D44",
                border: "none",
                color: "black",
              }}
              className="d-flex align-items-center"
              onClick={() => handlebtn2()}
            >
              <span>SEND TO OLD SUSPENSE</span>
              <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
            </Button>

            <Button
              style={{
                backgroundColor: "#3A7D44",
                border: "none",
                color: "black",
              }}
              className="d-flex align-items-center"
              onClick={() => handlebtn3()}
            >
              <span>SEND TO OLD DUE</span>
              <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
            </Button>
          </div>
        </span>
      </div>

      <Modal isOpen={modal2} toggle={toggleModal2}>
        <ModalHeader
          toggle={toggleModal2}
          style={{ backgroundColor: "#C6EBC5", color: "white" }}
        >
          <i className="fas fa-users me-2"></i> Add New Row
        </ModalHeader>
        <ModalBody>
          <Form>
          <FormGroup>
              <Label for="OldNo">Old No</Label>
              <Input
                type="text"
                id="OldNo"
                name="OldNo"
                value={state.FillArray?.[0]?.OldNo || ''}
                readOnly
              />
            </FormGroup>
            

            <FormGroup>
              <Label for="yearSelect">Year</Label>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Input
                  type="select"
                  id="yearSelect"
                  name="F_YearMaster"
                  value={newRow.F_YearMaster}
                  onChange={handleInputChange}
                  style={{ flex: 1 }}
                >
                  <option value="">Select Year</option>
                  {state.YearArray &&
                    state.YearArray.map((option) => (
                      <option key={option.Id} value={option.Id}>
                        {option.Name}
                      </option>
                    ))}
                </Input>
                <Button
                  style={{ backgroundColor: "#C6EBC5", color: 'black', border: 'none' }}
                  onClick={toggleYearModal}
                >
                  ADD YEAR
                </Button>
              </div>
              {errors.F_YearMaster && <div style={{ color: "red", fontSize: "12px" }}>{errors.F_YearMaster}</div>}
            </FormGroup>

            <FormGroup>
              <Label for="locationSelect">Location</Label>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Input
                  type="select"
                  id="locationSelect"
                  name="F_CityMaster"
                  value={newRow.F_CityMaster}
                  onChange={handleInputChange}
                  style={{ flex: 1 }}
                >
                  <option value="">Select Location</option>
                  {state.CityArray &&
                    state.CityArray.map((option) => (
                      <option key={option.Id} value={option.Id}>
                        {option.Name}
                      </option>
                    ))}
                </Input>
                <Button
                  style={{ backgroundColor: "#C6EBC5", color: 'black', border: 'none' }}
                  onClick={toggleLocationModal}
                >
                  ADD CITY
                </Button>
              </div>
              {errors.F_CityMaster && <div style={{ color: "red", fontSize: "12px" }}>{errors.F_CityMaster}</div>}
            </FormGroup>

            <FormGroup>
              <Label for="departmentSelect">Department</Label>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginRight: "5px",
                }}
              >
                <Input
                  type="select"
                  id="departmentSelect"
                  name="F_TenderDepartment"
                  value={newRow.F_TenderDepartment || ""}
                  onChange={handleInputChange}
                >
                  <option value="">Select Department</option>
                  {state.DepartmentArray &&
                    state.DepartmentArray.map((option) => (
                      <option key={option.Id} value={option.Id}>
                        {option.Name}
                      </option>
                    ))}
                </Input>
                {errors.F_TenderDepartment && <div style={{ color: "red", fontSize: "12px" }}>{errors.F_TenderDepartment}</div>}

                <Button
                 style={{ backgroundColor: "#C6EBC5", color: 'black', border: 'none' }}
                  onClick={toggleDepartmentModal}
                >
                  ADD
                </Button>
              </div>
            </FormGroup>
            <FormGroup>
              <Label for="workTypeSelect">Work Type</Label>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Input
                  type="select"
                  id="workTypeSelect"
                  name="F_WorkTypeMaster"
                  value={newRow.F_WorkTypeMaster}
                  onChange={handleInputChange}
                  style={{ flex: 1 }}
                >
                  <option value="">Select Work Type</option>
                  {state.WorkTypeArray &&
                    state.WorkTypeArray.map((option) => (
                      <option key={option.Id} value={option.Id}>
                        {option.Name}
                      </option>
                    ))}
                </Input>
                <Button
                  style={{ backgroundColor: "#C6EBC5", color: 'black', border: 'none' }}
                  onClick={toggleWorkModal}
                >
                  ADD WORK TYPE
                </Button>
              </div>
              {errors.F_WorkTypeMaster && <div style={{ color: "red", fontSize: "12px" }}>{errors.F_WorkTypeMaster}</div>}
            </FormGroup>

            <FormGroup>
              <Label for="emdSecuritySelect">EMD/Security</Label>
              <Input
                type="select"
                id="emdSecuritySelect"
                name="F_FileMaster"
                value={newRow.F_FileMaster}
                onChange={handleInputChange}
              >
                <option value="">Select EMD/Security</option>
                {state.FileArray &&
                  state.FileArray.map((option) => (
                    <option key={option.Id} value={option.Id}>
                      {option.Name}
                    </option>
                  ))}
              </Input>
              {errors.F_FileMaster && <div style={{ color: "red", fontSize: "12px" }}>{errors.F_FileMaster}</div>}

            </FormGroup>
            <FormGroup>
              <Label for="amountInput">Amount</Label>
              <Input
                type="number"
                id="amountInput"
                name="Amount"
                value={newRow.Amount}
                onChange={handleInputChange}
              />
              {errors.Amount && <div style={{ color: "red", fontSize: "12px" }}>{errors.Amount}</div>}

            </FormGroup>
            <FormGroup>
              <Label for="fileInput">Scan EMD/Security</Label>
              <Input
                type="file"
                id="fileInput"
                name="file"
                onChange={handleFileInputChange}
              />
            </FormGroup>
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button style={{ backgroundColor: "#C6EBC5", color: 'black', border: 'none' }} onClick={handleFormSubmit}>
            Save
          </Button>
          <Button color="secondary" onClick={toggleModal2}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={modal} toggle={toggleModal}>
        <ModalHeader
          toggle={toggleModal}
          style={{ backgroundColor: "#C6EBC5", color: "white" }}
        >
          <i className="fas fa-users me-2"></i> Add New Row
        </ModalHeader>
        <ModalBody>
          <Form>
          <FormGroup>
              <Label for="OldNo">Old No</Label>
              <Input
                type="text"
                id="OldNo"
                name="OldNo"
                value={state.FillArray1?.[0]?.OldNo || ''}
                readOnly
              />
            </FormGroup>
            

            <FormGroup>
              <Label for="yearSelect">Year</Label>

              {state.FillArray1 &&
                      state.FillArray1.length > 0 &&
                      state.FillArray1[0].YEAR ? (
                        <Input
                          type="text"
                          value={
                            state.FillArray1[0].YEAR
                              ? state.FillArray1[0].YEAR
                              : 0
                          }
                          disabled
                        />
                      ) : (
                        <Input
                type="select"
                id="yearSelect"
                name="F_YearMaster"
                value={newRow.F_YearMaster}
                onChange={handleInputChange}
              >
                <option value="">Select Year</option>
                {state.YearArray &&
                  state.YearArray.map((option) => (
                    <option key={option.Id} value={option.Id}>
                      {option.Name}
                    </option>
                  ))}
              </Input>
 
                      )}

             
            </FormGroup>
            <FormGroup>
              <Label for="locationSelect">Location</Label>


              {state.FillArray1 &&
                      state.FillArray1.length > 0 &&
                      state.FillArray1[0].LOCATION ? (
                        <Input
                          type="text"
                          value={
                            state.FillArray1[0].LOCATION
                              ? state.FillArray1[0].LOCATION
                              : 0
                          }
                          disabled
                        />
                      ) : (
                        <Input
                        type="select"
                        id="locationSelect"
                        name="F_CityMaster"
                        value={newRow.F_CityMaster}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Location</option>
                        {state.CityArray &&
                          state.CityArray.map((option) => (
                            <option key={option.Id} value={option.Id}>
                              {option.Name}
                            </option>
                          ))}
                      </Input>
                      )}  
            </FormGroup>
            <FormGroup>
              <Label for="departmentSelect">Department</Label>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginRight: "5px",
                }}
              >


                {state.FillArray1 &&
                      state.FillArray1.length > 0 &&
                      state.FillArray1[0].DEPARTMENT ? (
                        <Input
                          type="text"
                          value={
                            state.FillArray1[0].DEPARTMENT
                              ? state.FillArray1[0].DEPARTMENT
                              : 0
                          }
                          disabled
                        />
                      ) : (
                        <Input
                  type="select"
                  id="departmentSelect"
                  name="F_TenderDepartment"
                  value={newRow.F_TenderDepartment || ""}
                  onChange={handleInputChange}
                >
                  <option value="">Select Department</option>
                  {state.DepartmentArray &&
                    state.DepartmentArray.map((option) => (
                      <option key={option.Id} value={option.Id}>
                        {option.Name}
                      </option>
                    ))}
                </Input>
                )}
                
               
              </div>
            </FormGroup>
            <FormGroup>
              <Label for="workTypeSelect">Work Type</Label>
              {state.FillArray1 &&
                      state.FillArray1.length > 0 &&
                      state.FillArray1[0].WORKTYPE ? (
                        <Input
                          type="text"
                          value={
                            state.FillArray1[0].WORKTYPE
                              ? state.FillArray1[0].WORKTYPE
                              : 0
                          }
                          disabled
                        />
                      ) : (
                        <Input
                        type="select"
                        id="workTypeSelect"
                        name="F_WorkTypeMaster"
                        value={newRow.F_WorkTypeMaster}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Work Type</option>
                        {state.WorkTypeArray &&
                          state.WorkTypeArray.map((option) => (
                            <option key={option.Id} value={option.Id}>
                              {option.Name}
                            </option>
                          ))}
                      </Input>
                )}
             
              
            </FormGroup>

            <FormGroup>
              <Label for="emdSecuritySelect">EMD/Security</Label>

              {state.FillArray1 &&
                      state.FillArray1.length > 0 &&
                      state.FillArray1[0].EMD ? (
                        <Input
                          type="text"
                          value={
                            state.FillArray1[0].EMD
                              ? state.FillArray1[0].EMD
                              : 0
                          }
                          disabled
                        />
                      ) : (
                        <Input
                type="select"
                id="emdSecuritySelect"
                name="F_FileMaster"
                value={newRow.F_FileMaster}
                onChange={handleInputChange}
              >
                <option value="">Select EMD/Security</option>
                {state.FileArray &&
                  state.FileArray.map((option) => (
                    <option key={option.Id} value={option.Id}>
                      {option.Name}
                    </option>
                  ))}
              </Input>
                )}
             
             
            </FormGroup>
            <FormGroup>
              <Label for="amountInput">Amount</Label>

              {state.FillArray1 &&
                    state.FillArray1.length > 0 &&
                    state.FillArray1[0].AMOUNT ? (
                      <Input
                        type="number"
                        value={state.FillArray1[0].AMOUNT}
                        disabled
                      />
                    ) : (
                      
                      <Input
                type="number"
                id="amountInput"
                name="Amount"
                value={newRow.Amount}
                onChange={handleInputChange}
              />
                    )}
            
             
            </FormGroup>
            <FormGroup>
              <Label for="fileInput">Scan EMD/Security</Label>

              {state.FillArray1 &&
                    state.FillArray1.length > 0 &&
                    state.FillArray1[0].FILE ? (
                      <Input
                        type="text"
                        value={state.FillArray1[0].FILE}
                        disabled
                      />
                    ) : (
                      <Input
                type="file"
                id="fileInput"
                name="file"
                onChange={handleFileInputChange}
              />
                    )}
              
            </FormGroup>
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button style={{ backgroundColor: "#C6EBC5", color: 'black', border: 'none' }} onClick={handleFormSubmit}>
            Save
          </Button>
          <Button color="secondary" onClick={toggleModal}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={departmentModal} toggle={toggleDepartmentModal}>
        <ModalHeader
          toggle={toggleDepartmentModal}
          style={{ backgroundColor: "#C6EBC5", color: "white" }}
        >
          <i className="fas fa-users me-2"></i>Add Department
        </ModalHeader>
        <ModalBody>
          <Form>
            <FormGroup>
              <Label for="newDepartmentName">Department Name</Label>
              <Input
                type="text"
                id="newDepartmentName"
                name="Name"
                value={newDepartment}
                onChange={(e) => setNewDepartment(e.target.value)}
              />
            </FormGroup>
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button style={{ backgroundColor: "#C6EBC5", color: 'black', border: 'none' }} onClick={handleDepartmentSubmit}>
            Add Department
          </Button>{" "}
          <Button color="secondary" onClick={toggleDepartmentModal}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={locationModal} toggle={toggleLocationModal} >
        <ModalHeader
          toggle={toggleLocationModal}
          style={{ backgroundColor: "#C6EBC5", color: "white" }}
        >
          <i className="fas fa-users me-2"></i> Add Location
        </ModalHeader>
        <ModalBody>
          <Form>
            <FormGroup>
              <Label for="newLocationName">Location Name</Label>
              <Input
                type="text"
                id="newLocationName"
                name="Name"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
              />
            </FormGroup>
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button
            style={{
              backgroundColor: "#C6EBC5",
              color: "black",
              border: "none",
              fontWeight: "bold",
            }}
            onClick={handleLocationSubmit}
          >
            Add Location
          </Button>{" "}
          <Button color="secondary" onClick={toggleLocationModal}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={workModal} toggle={toggleWorkModal}>
        <ModalHeader toggle={toggleWorkModal}>Add Work</ModalHeader>
        <ModalBody>
          <Form>
            <FormGroup>
              <Label for="newWorkName">Work Name</Label>
              <Input
                type="text"
                id="newWorkName"
                name="Name"
                value={newWork}
                onChange={(e) => setNewWork(e.target.value)}
              />
            </FormGroup>
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button
            style={{
              backgroundColor: "#C6EBC5",
              color: "black",
              border: "none",
              fontWeight: "bold",
            }}
            onClick={handleWorkSubmit}
          >
            Add Work
          </Button>{" "}
          <Button color="secondary" onClick={toggleWorkModal}>
            Cancel
          </Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={yearModal} toggle={toggleYearModal}>
        <ModalHeader toggle={toggleYearModal}>Add Year</ModalHeader>
        <ModalBody>
          <Form>
            <FormGroup>
              <Label for="newYearName">Year Name</Label>
              <Input
                type="text"
                id="newYearName"
                name="Name"
                value={newYear}
                onChange={(e) => setNewYear(e.target.value)}
              />
            </FormGroup>
          </Form>
        </ModalBody>
        <ModalFooter>
          <Button
            style={{
              backgroundColor: "#C6EBC5",
              color: "black",
              border: "none",
              fontWeight: "bold",
            }}
            onClick={handleYearSubmit}
          >
            Add Year
          </Button>{" "}
          <Button color="secondary" onClick={toggleYearModal}>
            Cancel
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
                    <th style={{ backgroundColor: "#f8d7da" }}>To Position</th>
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
export default Post_OldStartList;
