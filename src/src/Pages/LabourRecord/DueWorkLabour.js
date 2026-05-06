import React from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import TenderTable from "./TenderTable";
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
  Form,
  FormGroup,
  Label,
  Input,
  Row,
  Col,
  Button,
} from "reactstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const DueWorkLabour = ({ headerState , tenderArray}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  // const [tenderArray, setTenderArray] = useState([]);
  //const toggle = () => setModal(!modal);
  const [state, setState] = useState({
    id: 0,
    LabourArray: [],
    LabourRegistrationNoAuto: [],
    FillArray: [],
    IsPFACtiveArray: [
      {
        Id: 1,
        Name: "Active",
      },
      {
        Id: 2,
        Name: "Non-Active",
      },
    ],
    IsPFArray: [
      {
        Id: 1,
        Name: "Yes",
      },
      {
        Id: 2,
        Name: "No",
      },
    ],
    F_PFTypeMasterArray: [
      {
        Id: 1,
        Name: "PF Register(Fix)/100%",
      },
      {
        Id: 2,
        Name: "PF Register(100%)",
      },
    ],
    F_RelativeMasterArray: [
      {
        Id: 1,
        Name: "Father",
      },
      {
        Id: 2,
        Name: "Husband",
      },
    ],
    F_SalaryTypeMasterArray: [
      {
        Id: 1,
        Name: "Per day",
      },
      {
        Id: 2,
        Name: "Per Month",
      },
    ],
    ParticularArray: [],
    LabourRegistrationArray: [],
    CityArray: [],
    BankNameArray: [],
    formData: {},
    isProgress: true,
  });

  const [newRow, setNewRow] = useState({
    Id: 1,
    LabourRegistrationNo: "",
    LabourRegistrationNoAuto: "",
    RelativeName: "",
    F_Post: "",
    F_CityMaster: "",
    Location: "",
    Name: "",
    IFSC: "",
    F_RelativeMaster: "",
    BankAccountNo: "",
    MobileNo: "",
    StaffName: "",
    StaffMobNo: "",
    GuardianName: "",
    GuardianMobNo: "",
    AadhaarNo: "",
    JoiningDate: "",
    AadharScan: "",
    BankPassBook: "",
    PoliceVerificationScan: "",
    UAN: "",
    PF: "",
    ESIC: "",
    UserID: "",
    DOB: "",
    BankName: "",
    F_PFTypeMaster: "",
    Salary: "",
    F_SalaryTypeMaster: "",
    IsPF: "",
    IsPFActive: "",
  });

  const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/LPostMaster`;
  const API_URL3 = `${API_WEB_URLS.MASTER}/0/token/CityMaster`;
 // const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/DueWorkLabourMaster`;
  const API_URL4 = `${API_WEB_URLS.MASTER}/0/token/LabourRegistrationNo`;
  const API_URL5 = `${API_WEB_URLS.MASTER}/0/token/labourjoiningmaster`;
  const API_URL_SAVE = `${API_WEB_URLS.LabourJoiningForm}/0/token`;
  const API_URL_Update = `${API_WEB_URLS.NewLabourUpdate}/0/token`;
  const Get_Data = `${API_WEB_URLS.GetLabourJoining}/0/token`;

  useEffect(() => {
    // Load Posts
    Fn_FillListData(dispatch, setState, "ParticularArray", `${API_URL2}/Id/0`);

    // Fn_FillListData(
    //   dispatch,
    //   setTenderArray,
    //   "gridData",
    //   `${API_URL1}/${headerState.F_PartnerMaster}/${headerState.F_FirmMaster}`
    // );
    
    // Load Cities
    Fn_FillListData(dispatch, setState, "CityArray", `${API_URL3}/Id/0`);

    Fn_FillListData(
      dispatch,
      setState,
      "LabourRegistrationNoAuto",
      `${API_URL4}/Id/0`
    );

    // Fn_FillListData(
    //   dispatch,
    //   setTenderArray,
    //   "gridData",
    //   `${API_URL1}/Id/61`
    // );
  }, [dispatch]);

  const toggle = (row) => {
    console.log("row", row.Id);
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewRow((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setNewRow((prev) => ({ ...prev, [name]: files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const Obj = JSON.parse(localStorage.getItem("YesBank"));
    const formData = new FormData();
    formData.append("F_FirmMaster", headerState.F_FirmMaster);
    formData.append("F_PartnerMaster", headerState.F_PartnerMaster);
    formData.append("F_PostMaster", 61);
    formData.append("isAdd", false);
    formData.append(
      "F_Post",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].F_Post
        ? state.FillArray[0].F_Post
        : newRow.F_Post || ""
    );
    formData.append(
      "Location",
      state.FillArray.length > 0 ? state.FillArray[0].Location : ""
    );
    formData.append(
      "Name",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].Name
        ? state.FillArray[0].Name
        : newRow.Name || ""
    );
    formData.append(
      "RelativeName",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].FatherName
        ? state.FillArray[0].FatherName
        : newRow.RelativeName || ""
    );
    formData.append(
      "F_RelativeMaster",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].F_RelativeMaster
        ? state.FillArray[0].F_RelativeMaster
        : newRow.F_RelativeMaster || ""
    );
    formData.append(
      "MobileNo",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].MobileNo
        ? state.FillArray[0].MobileNo
        : newRow.MobileNo || ""
    );
    formData.append(
      "StaffName",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].StaffName
        ? state.FillArray[0].StaffName
        : newRow.StaffName || ""
    );
    formData.append(
      "StaffMobNo",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].StaffMobileNo
        ? state.FillArray[0].StaffMobileNo
        : newRow.StaffMobNo || ""
    );
    formData.append(
      "GuardianName",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].GuardianName
        ? state.FillArray[0].GuardianName
        : newRow.GuardianName || ""
    );
    formData.append(
      "GuardianMobNo",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].GuardianMobileNo
        ? state.FillArray[0].GuardianMobileNo
        : newRow.GuardianMobNo || ""
    );
    formData.append(
      "AadhaarNo",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].AadhaarNo
        ? state.FillArray[0].AadhaarNo
        : newRow.AadhaarNo || ""
    );
    formData.append(
      "JoiningDate",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].JoiningDate
        ? state.FillArray[0].JoiningDate
        : newRow.JoiningDate || ""
    );
    formData.append(
      "AadharScan",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].AadharScan
        ? state.FillArray[0].AadharScan
        : newRow.AadharScan || ""
    );
    formData.append(
      "BankPassBook",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].BankPassBook
        ? state.FillArray[0].BankPassBook
        : newRow.BankPassBook || ""
    );
    formData.append(
      "PoliceVerificationScan",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].PoliceVerificationScan
        ? state.FillArray[0].PoliceVerificationScan
        : newRow.PoliceVerificationScan || ""
    );
    formData.append(
      "UAN",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].UAN
        ? state.FillArray[0].UAN
        : newRow.UAN || ""
    );
    formData.append(
      "PF",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].PF
        ? state.FillArray[0].PF
        : newRow.PF || ""
    );
    formData.append(
      "ESIC",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].ESIC
        ? state.FillArray[0].ESIC
        : newRow.ESIC || ""
    );
    formData.append(
      "IsPF",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].IsPF
        ? state.FillArray[0].IsPF
        : newRow.IsPF || ""
    );
    formData.append(
      "IsPFActive",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].IsPFActive
        ? state.FillArray[0].IsPFActive
        : newRow.IsPFActive || ""
    );
    formData.append(
      "F_PFTypeMaster",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].F_PFTypeMaster
        ? state.FillArray[0].F_PFTypeMaster
        : newRow.F_PFTypeMaster || ""
    );
    formData.append(
      "BankAccountNo",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].BankAccountNo
        ? state.FillArray[0].BankAccountNo
        : newRow.BankAccountNo || ""
    );
    formData.append(
      "BankName",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].BankName
        ? state.FillArray[0].BankName
        : newRow.BankName || ""
    );
    formData.append(
      "IFSC",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].IFSC
        ? state.FillArray[0].IFSC
        : newRow.IFSC || ""
    );
    formData.append(
      "Salary",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].Salary
        ? state.FillArray[0].Salary
        : newRow.Salary || ""
    );
    formData.append(
      "F_SalaryTypeMaster",
      state.FillArray &&
        state.FillArray.length > 0 &&
        state.FillArray[0].F_SalaryTypeMaster
        ? state.FillArray[0].F_SalaryTypeMaster
        : newRow.F_SalaryTypeMaster || ""
    );
    formData.append(
      "DOB",
      state.FillArray && state.FillArray.length > 0 && state.FillArray[0].DOB
        ? state.FillArray[0].DOB
        : newRow.DOB || ""
    ); // Default DOB if none provided
    formData.append("UserID", Obj.Id);

    // formData.append("LabourRegistrationNo", newRow.LabourRegistrationNo);

    try {
      await Fn_AddEditData(
        dispatch,
        setState,
        { arguList: { id: state.FillArray[0].Id, formData } },
        API_URL_SAVE,
        true,
        "NewJoiningLabour",
        navigate,
        "#"
      );

      toggle();
      window.location.reload();
    } catch (error) {
      console.error("Error during form submission:", error);
    }
  };

  const handleRowSelection = (rowIndex) => {
    setSelectedRows((prev) =>
      prev.includes(rowIndex)
        ? prev.filter((i) => i !== rowIndex)
        : [...prev, rowIndex]
    );
  };

  const getCommaSeparatedIds = () =>
    selectedRows
      .map((index) => tenderArray[index]?.Id)
      .filter(Boolean)
      .join(",");


  const handlebtn1 = async () => {
    if (selectedRows.length == 0) {
      alert("Please select a row");
      return; // Stop execution if no rows are selected
    }

    if (state.FillArray.length > 0 && state.FillArray[0].DuePoint !== 0) {
      alert("Please fill the form");
      return;
    }

    const IdsString = getCommaSeparatedIds();
    console.log(IdsString);
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 62);
    formData.append("UserId", obj.Id);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: state.id || 0, formData: formData } },
      API_URL_Update,
      true,
      "tenderArray",
      navigate,
      "#"
    );
    window.location.reload();
  };

  return (
    <div className="page-content">
      <div style={{ marginTop: "-70px" }}>
        <Breadcrumbs
          title="DUE WORK LABOUR-1"
          breadcrumbItem="DUE WORK LABOUR-1"
        />

        <div style={{ overflowX: "auto" }}>
          {tenderArray.length > 0 && (
            <TenderTable
              data={tenderArray}
              toggle={toggle}
              handleRowSelection={handleRowSelection}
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
                <span>SEND TO CURRENT LABOUR DATA</span>
                <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
              </Button>
            </span>
          </div>

          <Modal isOpen={modal} toggle={toggle} size="lg">
            <ModalHeader toggle={toggle}>JOINING FORM (DUE-1)</ModalHeader>
            <ModalBody>
              <Form onSubmit={handleSubmit}>
                <Row className="justify-content-center mt-4 mb-3">
                  <Col md={12}>
                    <div className="text-center">
                      <h5 className="border-bottom pb-2">FOR FIELD WORK</h5>
                    </div>
                  </Col>
                </Row>

                <Col md={4}>
                  <FormGroup>
                    <Label for="LabourRegistrationNoAuto">1. Reg No</Label>
                    <Input
                      type="text"
                      value={
                        state.LabourRegistrationNoAuto?.[0]
                          ?.LabourRegistrationNoAuto
                      }
                    ></Input>
                  </FormGroup>
                </Col>

                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label for="F_Post">2. Post</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0]["Post Name"] ? (
                        <Input
                          type="text"
                          value={state.FillArray[0]["Post Name"]}
                          disabled
                        />
                      ) : (
                        <Input
                          type="select"
                          name="F_Post"
                          id="F_Post"
                          value={newRow.F_Post}
                          onChange={handleChange}
                        >
                          <option value="">Select</option>
                          {state.ParticularArray?.map((data) => (
                            <option key={data.Id} value={data.Id}>
                              {data.Name}
                            </option>
                          ))}
                        </Input>
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="Location">3. Location</Label>
                      <Input
                        type="text"
                        name="Location"
                        id="Location"
                        value={
                          state.FillArray.length > 0
                            ? state.FillArray[0].Location
                            : ""
                        }
                      ></Input>
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="Name">4. Name</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].Name ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].Name}
                          disabled
                        />
                      ) : (
                        <Input
                          type="text"
                          name="Name"
                          id="Name"
                          value={newRow.Name}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label for="RelativeName">5. Relative Name</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].FatherName ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].FatherName}
                          disabled
                        />
                      ) : (
                        <Input
                          type="text"
                          name="RelativeName"
                          id="RelativeName"
                          value={newRow.RelativeName}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="F_RelativeMaster">6. Relation Type</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0]["Relative Name"] ? (
                        <Input
                          type="text"
                          value={state.FillArray[0]["Relative Name"]}
                          disabled
                        />
                      ) : (
                        <Input
                          type="select"
                          name="F_RelativeMaster"
                          id="F_RelativeMaster"
                          value={newRow.F_RelativeMaster}
                          onChange={handleChange}
                        >
                          <option value="">Select</option>
                          {state.F_RelativeMasterArray?.map((data) => (
                            <option key={data.Id} value={data.Id}>
                              {data.Name}
                            </option>
                          ))}
                        </Input>
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="MobileNo">7. Mobile Number</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].MobileNo ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].MobileNo}
                          disabled
                        />
                      ) : (
                        <Input
                          type="tel"
                          name="MobileNo"
                          id="MobileNo"
                          value={newRow.MobileNo}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label for="StaffName">8. Staff Name</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].StaffName ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].StaffName}
                          disabled
                        />
                      ) : (
                        <Input
                          type="text"
                          name="StaffName"
                          id="StaffName"
                          value={newRow.StaffName}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="StaffMobileNo">9. Staff Mobile Number</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].StaffMobileNo ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].StaffMobileNo}
                          disabled
                        />
                      ) : (
                        <Input
                          type="tel"
                          name="StaffMobNo"
                          id="StaffMobNo"
                          value={newRow.StaffMobNo}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="GuardianName">10. Guardian Name</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].GuardianName ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].GuardianName}
                          disabled
                        />
                      ) : (
                        <Input
                          type="text"
                          name="GuardianName"
                          id="GuardianName"
                          value={newRow.GuardianName}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label for="GuardianMobileNo">
                        11. Guardian Mobile Number
                      </Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].GuardianMobileNo ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].GuardianMobileNo}
                          disabled
                        />
                      ) : (
                        <Input
                          type="tel"
                          name="GuardianMobNo"
                          id="GuardianMobNo"
                          value={newRow.GuardianMobNo}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="AadhaarNo">12. Aadhar Number</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].AadhaarNo ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].AadhaarNo}
                          disabled
                        />
                      ) : (
                        <Input
                          type="number"
                          name="AadhaarNo"
                          id="AadhaarNo"
                          value={newRow.AadhaarNo}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="JoiningDate">13. Joining Date</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].JoiningDate ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].JoiningDate}
                          disabled
                        />
                      ) : (
                        <Input
                          type="date"
                          name="JoiningDate"
                          id="JoiningDate"
                          value={newRow.JoiningDate}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label for="AadhaarScan">14. Aadhaar Scan</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].AadharScan ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].AadharScan}
                          disabled
                        />
                      ) : (
                        <Input
                          type="file"
                          name="AadharScan"
                          id="AadharScan"
                          onChange={handleFileChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="BankPassBookScan">
                        15. Bank Pass Book Scan
                      </Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].BankPassBook ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].BankPassBook}
                          disabled
                        />
                      ) : (
                        <Input
                          type="file"
                          name="BankPassBook"
                          id="BankPassBook"
                          onChange={handleFileChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="PoliceVerificationScan">
                        16. Police Verification Scan
                      </Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].PoliceVerificationScan ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].PoliceVerificationScan}
                          disabled
                        />
                      ) : (
                        <Input
                          type="file"
                          name="PoliceVerificationScan"
                          id="PoliceVerificationScan"
                          onChange={handleFileChange}
                        />
                      )}
                    </FormGroup>
                  </Col>
                </Row>

                <Row className="justify-content-center mt-4 mb-3">
                  <Col md={12}>
                    <div className="text-center">
                      <h5 className="border-bottom pb-2">FOR PF</h5>
                    </div>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label for="IsPFActive">17. PF Active</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].IsPFActive ? (
                        <Input
                          type="text"
                          value={
                            state.IsPFACtiveArray.find(
                              (x) =>
                                x.Id == parseInt(state.FillArray[0].IsPFActive)
                            )?.Name || ""
                          }
                          disabled
                        />
                      ) : (
                        <Input
                          type="select"
                          name="IsPFActive"
                          id="IsPFActive"
                          value={newRow.IsPFActive}
                          onChange={handleChange}
                        >
                          <option value="">Select</option>
                          {state.IsPFACtiveArray?.map((data) => (
                            <option key={data.Id} value={data.Id}>
                              {data.Name}
                            </option>
                          ))}
                        </Input>
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="UAN">18. UAN</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].UAN ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].UAN}
                          disabled
                        />
                      ) : (
                        <Input
                          type="number"
                          name="UAN"
                          id="UAN"
                          value={newRow.UAN}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="PF">19. PF</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].PF ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].PF}
                          disabled
                        />
                      ) : (
                        <Input
                          type="number"
                          name="PF"
                          id="PF"
                          value={newRow.PF}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label for="ESIC">20. ESIC</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].ESIC ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].ESIC}
                          disabled
                        />
                      ) : (
                        <Input
                          type="number"
                          name="ESIC"
                          id="ESIC"
                          value={newRow.ESIC}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="F_PFTypeMaster">21. PF For</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0]["PFType Name"] ? (
                        <Input
                          type="text"
                          value={state.FillArray[0]["PFType Name"]}
                          disabled
                        />
                      ) : (
                        <Input
                          type="select"
                          name="F_PFTypeMaster"
                          id="F_PFTypeMaster"
                          value={newRow.F_PFTypeMaster}
                          onChange={handleChange}
                        >
                          <option value="">Select</option>
                          {state.F_PFTypeMasterArray?.map((data) => (
                            <option key={data.Id} value={data.Id}>
                              {data.Name}
                            </option>
                          ))}
                        </Input>
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="IsPF">22. PF Toggle</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].IsPF ? (
                        <Input
                          type="text"
                          value={
                            state.IsPFArray.find(
                              (x) => x.Id == parseInt(state.FillArray[0].IsPF)
                            )?.Name || ""
                          }
                          disabled
                        />
                      ) : (
                        <Input
                          type="select"
                          name="IsPF"
                          id="IsPF"
                          value={newRow.IsPF}
                          onChange={handleChange}
                        >
                          <option value="">Select</option>
                          {state.IsPFArray?.map((data) => (
                            <option key={data.Id} value={data.Id}>
                              {data.Name}
                            </option>
                          ))}
                        </Input>
                      )}
                    </FormGroup>
                  </Col>
                </Row>

                <Row className="justify-content-center mt-4 mb-3">
                  <Col md={12}>
                    <div className="text-center">
                      <h5 className="border-bottom pb-2">FOR SALARY WORK</h5>
                    </div>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label for="DOB">23. DOB</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].DOB ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].DOB}
                          disabled
                        />
                      ) : (
                        <Input
                          type="date"
                          name="DOB"
                          id="DOB"
                          value={newRow.DOB}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="BankAccountNo">24. Account Number</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].BankAccountNo ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].BankAccountNo}
                          disabled
                        />
                      ) : (
                        <Input
                          type="number"
                          name="BankAccountNo"
                          id="BankAccountNo"
                          value={newRow.BankAccountNo}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="BankName">25. Bank Name</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].BankName ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].BankName}
                          disabled
                        />
                      ) : (
                        <Input
                          type="text"
                          name="BankName"
                          id="BankName"
                          value={newRow.BankName}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <FormGroup>
                      <Label for="IFSC">26. IFSC Code</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].IFSC ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].IFSC}
                          disabled
                        />
                      ) : (
                        <Input
                          type="text"
                          name="IFSC"
                          id="IFSC"
                          value={newRow.IFSC}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>
                  <Col md={4}>
                    <FormGroup>
                      <Label for="Salary">27. Salary</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0].Salary ? (
                        <Input
                          type="text"
                          value={state.FillArray[0].Salary}
                          disabled
                        />
                      ) : (
                        <Input
                          type="number"
                          name="Salary"
                          id="Salary"
                          value={newRow.Salary}
                          onChange={handleChange}
                        />
                      )}
                    </FormGroup>
                  </Col>

                  <Col md={4}>
                    <FormGroup>
                      <Label for="F_SalaryTypeMaster">28. SalaryType</Label>
                      {state.FillArray &&
                      state.FillArray.length > 0 &&
                      state.FillArray[0]["SalaryType Name"] ? (
                        <Input
                          type="text"
                          value={state.FillArray[0]["SalaryType Name"]}
                          disabled
                        />
                      ) : (
                        <Input
                          type="select"
                          name="F_SalaryTypeMaster"
                          id="F_SalaryTypeMaster"
                          value={newRow.F_SalaryTypeMaster}
                          onChange={handleChange}
                        >
                          <option value="">Select</option>
                          {state.F_SalaryTypeMasterArray?.map((data) => (
                            <option key={data.Id} value={data.Id}>
                              {data.Name}
                            </option>
                          ))}
                        </Input>
                      )}
                    </FormGroup>
                  </Col>
                </Row>

                <div className="text-center mt-4">
                  <Button color="primary" type="submit" onClick={handleSubmit}>
                    Submit & Send to DUE-1
                  </Button>
                  <Button color="secondary" className="ms-2" onClick={toggle}>
                    Cancel
                  </Button>
                </div>
              </Form>
            </ModalBody>
          </Modal>
        </div>
      </div>
    </div>
  );
};
export default DueWorkLabour;
