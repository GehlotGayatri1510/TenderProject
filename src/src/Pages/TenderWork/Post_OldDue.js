import React, { useState, useEffect } from "react";
import NewTenderTable from "./NewTenderTable";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import {
  Fn_FillListData,
  Fn_AddEditData,
  Fn_DisplayData,
} from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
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

const Post_OldDue = (props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tenderData, setTenderData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [modal, setModal] = useState(false);
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);

  const [state, setState] = useState({
    id: 0,
    WorkTypeArray: [],
    FillArray: [],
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
  const API_URL5 = API_WEB_URLS.MASTER + "/0/token/DueTenderData";
  const API_URL9 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
  const API_URL10 = API_WEB_URLS.MASTER + "/0/token/NewTender_OldNo";
  const API_URL_SAVE = `${API_WEB_URLS.TenderFileMasterL}/0/token`;
  const API_URL_GET = `${API_WEB_URLS.GetTenderData}/0/token`;

  useEffect(() => {
    Fn_FillListData(dispatch, setState, "WorkTypeArray", API_URL + "/Id/0");
    Fn_FillListData(dispatch, setState, "YearArray", API_URL1 + "/Id/0");
    Fn_FillListData(dispatch, setState, "CityArray", API_URL2 + "/Id/0");
    Fn_FillListData(dispatch, setState, "FileArray", API_URL3 + "/Id/0");
    Fn_FillListData(dispatch, setState, "DepartmentArray", API_URL4 + "/Id/0");
    Fn_FillListData(dispatch, setState, "FillArray", API_URL10 + "/Id/0");
  }, []);

  const toggleModal = (row) => {
    //console.log('row', row.Id)
    Fn_FillListData(
      dispatch,
      setState,
      "FillArray",
      API_URL5 + "/Id/" + row.Id
    );
    setState((prevState) => ({
      ...prevState,
      id: row.Id,
    }));
    setModal(!modal);
  };

  useEffect(() => {
    const HeaderState = props.HeaderState;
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

  // Handle row selection
  const handleRowSelection = (index) => {
    setSelectedRows((prevSelectedRows) =>
      prevSelectedRows.includes(index)
        ? prevSelectedRows.filter((i) => i !== index)
        : [...prevSelectedRows, index]
    );
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRow({ ...newRow, [name]: value });
  };

  const handleFileInputChange = (e) => {
    setNewRow({ ...newRow, file: e.target.files[0] });
  };

   
  const handleFormSubmit = async () => {
    const { HeaderState } = props;
    const obj = JSON.parse(localStorage.getItem("YesBank"));
  
    const isEdit = state.FillArray && state.FillArray.length > 0;
    const formData = new FormData();
    let dueCount = 0;
  
    // Collecting values (either from FillArray or newRow)
    const F_YearMaster = isEdit ? state.FillArray[0].F_YearMaster : newRow.F_YearMaster;
    const F_CityMaster = isEdit ? state.FillArray[0].F_CityMaster : newRow.F_CityMaster;
    const F_TenderDepartment = isEdit ? state.FillArray[0].F_TenderDepartment : newRow.F_TenderDepartment;
    const F_WorkTypeMaster = isEdit ? state.FillArray[0].F_WorkTypeMaster : newRow.F_WorkTypeMaster;
    const F_FileMaster = isEdit ? state.FillArray[0].F_FileMaster : newRow.F_FileMaster;
    const Amount = isEdit ? state.FillArray[0].AMOUNT : newRow.Amount;
    const File = isEdit ? state.FillArray[0].FILE : newRow.file;
  
    // 🔍 Validation check
    if (!F_YearMaster || !F_CityMaster || !F_TenderDepartment || !F_WorkTypeMaster || !F_FileMaster || !Amount || !File) {
      alert("Please fill all required fields before submitting.");
      return;
    }
  
    const appendIfValid = (key, value) => {
      if (value !== null && value !== undefined && value !== "") {
        formData.append(key, value);
      } else {
        dueCount += 1;
      }
    };
  
    // Append required and validated values
    appendIfValid("F_FirmMaster", HeaderState.F_FirmMaster || 0);
    appendIfValid("F_PartnerMaster", HeaderState.F_PartnerMaster || 0);
    appendIfValid("F_PostMaster", HeaderState.F_PostMaster || 0);
    appendIfValid("UserId", obj.Id);
    appendIfValid("F_YearMaster", F_YearMaster);
    appendIfValid("F_CityMaster", F_CityMaster);
    appendIfValid("F_TenderDepartment", F_TenderDepartment);
    appendIfValid("F_WorkTypeMaster", F_WorkTypeMaster);
    appendIfValid("F_FileMaster", F_FileMaster);
    appendIfValid("Amount", Amount);
    appendIfValid("File", File);
    appendIfValid("DuePoint", dueCount);
  
    try {
      await Fn_AddEditData(
        dispatch,
        setState,
        {
          arguList: {
            id: isEdit ? state.FillArray[0].Id : 0,
            formData: formData,
          },
        },
        API_URL_SAVE,
        true,
        "TenderH",
        navigate,
        "#"
      );
      window.location.reload();
  
      if (!isEdit && newRow) {
        setTenderData((prevData) => [...prevData, newRow]);
      }
      toggleModal();
    } catch (error) {
      console.error("Error in form submission:", error);
    }
  };
  
  function getCommaSeparatedIds() {
    let selectedIds = selectedRows.map((index) => tenderData[index].Id);

    let commaSeparatedIds = selectedIds.join(",");
    return commaSeparatedIds;
  }
 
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
    formData.append("F_PostMasterTo", 7);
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
    formData.append("F_PostMasterTo", 77);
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
    toggleWorker();
    Fn_FillListData(
      dispatch,
      setState,
      "WorkerDetails",
      API_URL9 + "/Id/" + row.Id
    );
  };

  return (
    <div style={{ marginTop: "-50px" }}>
      <Breadcrumbs title="OLD DUE" breadcrumbItem="OLD DUE" />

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
        <span style={{ marginRight: "20px" }}>
          
          <Button
            style={{
              backgroundColor: "#3A7D44",
              border: "none",
              color: "black",
            }}
            className="d-flex align-items-center mt-2"
            onClick={handlebtn2}
          >
            <span>SEND TO OLD START LIST</span>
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
            <span>SEND TO DUE WORK - 1</span>
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </Button>
        </span>
      </div>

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
                value={state.FillArray?.[0]?.OldNo || ""}
                readOnly
              />
            </FormGroup>

            <FormGroup>
              <Label for="yearSelect">Year</Label>
              {state.FillArray &&
              state.FillArray.length > 0 &&
              state.FillArray[0].YEAR ? (
                <Input
                  type="text"
                  value={state.FillArray[0].YEAR ? state.FillArray[0].YEAR : 0}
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
              {state.FillArray &&
              state.FillArray.length > 0 &&
              state.FillArray[0].LOCATION ? (
                <Input
                  type="text"
                  value={
                    state.FillArray[0].LOCATION
                      ? state.FillArray[0].LOCATION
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
                {state.FillArray &&
                state.FillArray.length > 0 &&
                state.FillArray[0].DEPARTMENT ? (
                  <Input
                    type="text"
                    value={
                      state.FillArray[0].DEPARTMENT
                        ? state.FillArray[0].DEPARTMENT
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
              {state.FillArray &&
              state.FillArray.length > 0 &&
              state.FillArray[0].WORKTYPE ? (
                <Input
                  type="text"
                  value={
                    state.FillArray[0].WORKTYPE
                      ? state.FillArray[0].WORKTYPE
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

              {state.FillArray &&
              state.FillArray.length > 0 &&
              state.FillArray[0].EMD ? (
                <Input
                  type="text"
                  value={state.FillArray[0].EMD ? state.FillArray[0].EMD : 0}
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

              {state.FillArray &&
              state.FillArray.length > 0 &&
              state.FillArray[0].AMOUNT ? (
                <Input
                  type="number"
                  value={state.FillArray[0].AMOUNT}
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

              {state.FillArray &&
              state.FillArray.length > 0 &&
              state.FillArray[0].FILE ? (
                <Input type="text" value={state.FillArray[0].FILE} disabled />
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
          <Button
            style={{
              backgroundColor: "#C6EBC5",
              color: "black",
              border: "none",
            }}
            onClick={handleFormSubmit}
          >
            Save
          </Button>
          <Button color="secondary" onClick={toggleModal}>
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
export default Post_OldDue;
