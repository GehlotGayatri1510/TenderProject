import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Fn_FillListData,
  Fn_GetReport,
  Fn_AddEditData,
} from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import NewJoiningLabour from "./NewJoiningLabour";
import DueWorkLabour from "./DueWorkLabour";
import CurrentLabourData from "./CurrentLabourData";
import LeftLabourData from "./LeftLabourData";
import ViewDemandVerify from "./ViewDemandVerify";
import ViewLabourAttendenceReport from "./ViewLabourAttendenceReport";
import ViewPaymentSent from "./ViewPaymentSent";
import BankSheet from "./BankSheet";
import FinishSalaryRecord from "./FinishSalaryRecord";
//  import PF_ESIC_FillExcel from "./PF_ESIC_FillExcel";
import AttendenceReport from "./AttendenceReport";
import {
  Card,
  CardBody,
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
import { useNavigate } from "react-router-dom";

const LabourSearch = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tenderArray, setTenderArray] = useState([]);
  const [tenderData, setTenderData] = useState([]);
  const [selectedPostMaster, setSelectedPostMaster] = useState("");
  const [F_PostMasterL, setPostMasterL] = useState(null);  
  const [selectedRowId, setSelectedRowId] = useState(null);
  const [modalAdd, setModalAdd] = useState(false);
  const [state, setState] = useState({
    PartnerArray: [],
    FirmPartnerArray: [],
    YearArray: [],
    MonthArray: [],
    LabourRegistrationNoAuto: [],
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
        Name: "Per Day",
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
    joiningdate: "",
    AadharScan: "",
    BankPassBook: "",
    PoliceVerificationScan: "",
    UAN: "",
    PF: "",
    ESIC: "",
    UserID: "",
    dob: "",
    BankName: "",
    F_PFTypeMaster: "",
    Salary: "",
    F_SalaryTypeMaster: "",
    IsPF: "",
    IsPFActive: "",
  });

  const radioOptions = [
    { value: "33", label: "TENDER RUN" },
    { value: "34", label: "TENDER HOLD-1" },
    { value: "35", label: "TENDER HOLD-2" },
    { value: "0", label: "TENDER ALL REPORT" },
  ];

  const [headerState, setHeaderState] = useState({
    F_PartnerMaster: "",
    F_FirmMaster: "",
    F_YearMaster: "",
    F_MonthMaster: "",
    F_PostMasterT: "",
  });

  const API_URL5 = `${API_WEB_URLS.MASTER}/0/token/PartnerMaster`;
  const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/MonthCountMaster`;
  const API_URL10 = `${API_WEB_URLS.MASTER}/0/token/YearMaster`;
  const API_URL6 = `${API_WEB_URLS.MASTER}/0/token/FirmPartnerMasterbyId`;
  const API_URL_GET = `${API_WEB_URLS.NewLabourReport}/0/token`;
  const API_URL_GETData = `${API_WEB_URLS.GetLabourReport}/0/token`;
  const [errorMessage, setErrorMessage] = useState("");
  const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/LPostMaster`;
  const API_URL3 = `${API_WEB_URLS.MASTER}/0/token/CityMaster`;
  const API_URL4 = `${API_WEB_URLS.MASTER}/0/token/LabourRegistrationNo`;
  const API_URL_SAVE = `${API_WEB_URLS.LabourJoiningForm}/0/token`;

  useEffect(() => {
    Fn_FillListData(dispatch, setState, "PartnerArray", `${API_URL5}/Id/0`);
    
     Fn_FillListData(dispatch, setState, "ParticularArray", `${API_URL2}/Id/0`);

     Fn_FillListData(dispatch, setState, "CityArray", `${API_URL3}/Id/0`);
 
     Fn_FillListData(
       dispatch,
       setState,
       "LabourRegistrationNoAuto",
       `${API_URL4}/Id/0`
     );
  }, []);

  const arr = [
    {
      Id: 60,
      Name: "1. NEW JOINING LABOUR",
      F_PostGroupMaster: 18,
      PostGroupName: "LABOUR RECORD",
    },
    {
      Id: 61,
      Name: "2. DUE WORK LABOUR-1",
      F_PostGroupMaster: 18,
      PostGroupName: "LABOUR RECORD",
    },
    {
      Id: 62,
      Name: "3. CURRENT LABOUR DATA",
      F_PostGroupMaster: 18,
      PostGroupName: "LABOUR RECORD",
    },

    {
      Id: 63,
      Name: "4. LEFT LABOUR",
      F_PostGroupMaster: 18,
      PostGroupName: "LABOUR RECORD",
    },

    {
      Id: 65,
      Name: "5. VIEW LABOUR ATTENDENCE REPORT",
      F_PostGroupMaster: 18,
      PostGroupName: "LABOUR RECORD",
    },

    {
      Id: 66,
      Name: "6. ATTENDENCE FILL EXCEL",
      F_PostGroupMaster: 18,
      PostGroupName: "LABOUR RECORD",
    },

    {
      Id: 64,
      Name: "7. VIEW DEMAND VERIFY",
      F_PostGroupMaster: 18,
      PostGroupName: "LABOUR RECORD",
    },

    {
      Id: 67,
      Name: "8. VIEW PAYMENT SENT THIS MONTH",
      F_PostGroupMaster: 18,
      PostGroupName: "LABOUR RECORD",
    },

    {
      Id: 69,
      Name: "9. FINISH SALARY RECORD",
      F_PostGroupMaster: 18,
      PostGroupName: "LABOUR RECORD",
    },

    {
      Id: 68,
      Name: "10. BANK SHEET(ONLY USE FOR BANK)",
      F_PostGroupMaster: 18,
      PostGroupName: "LABOUR RECORD",
    },

    {
      Id: 72,
      Name: "11. PF/ESIC FILL EXCEL",
      F_PostGroupMaster: 18,
      PostGroupName: "LABOUR RECORD",
    },
  ];

  const toggleAdd = (row) => {
    setSelectedRowId(row?.Id);
    setModalAdd(!modalAdd);
  };

  const handleChange1 = (e) => {
    const { name, value } = e.target;
  
    // Update header state with new value
    const updatedHeaderState = { ...headerState, [name]: value };
    setHeaderState(updatedHeaderState);
  
    // Conditional data fetching based on field changes
    if (name === "F_PartnerMaster") {
      Fn_FillListData(
        dispatch,
        setState,
        "FirmPartnerArray",
        `${API_URL6}/Id/${value}`
      );
    } else if (name === "F_FirmMaster") {
      Fn_FillListData(dispatch, setState, "YearArray", `${API_URL10}/Id/0`);
    } else if (name === "F_YearMaster") {
      Fn_FillListData(dispatch, setState, "MonthArray", `${API_URL1}/Id/0`);
    }

  
    // Destructure updated values (use updatedHeaderState for latest values)
    const {
      F_PartnerMaster,
      F_FirmMaster,
      F_YearMaster,
      F_MonthMaster,
      F_PostMasterT,
    } = updatedHeaderState;
  
    // If all required values are filled, fetch the report
    if (
      F_PartnerMaster &&
      F_FirmMaster &&
      F_YearMaster &&
      F_MonthMaster &&
      F_PostMasterT
    ) {
      const vformData = new FormData();
      vformData.append("F_PartnerMaster", F_PartnerMaster);
      vformData.append("F_FirmMaster", F_FirmMaster);
      vformData.append("F_YearMaster", F_YearMaster);
      vformData.append("F_MonthMaster", F_MonthMaster);
      vformData.append("F_PostMasterT", F_PostMasterT);
  
      Fn_GetReport(
        dispatch,
        setTenderData,
        "tenderData",
        API_URL_GET,
        { arguList: { id: 0, formData: vformData } },
        true
      );
    }
  };

  const handleLabourChange = (e, Id) => {
    const { value } = e.target;
    setPostMasterL(value);
    setSelectedPostMaster(value);

    if (parseInt(value) === 60) {
      setModalAdd(true);
    } else {
      setModalAdd(false);
    }

    const vformData = new FormData();
    vformData.append("F_TenderFileMaster", Id);
    vformData.append("F_PostMasterL", value);

    Fn_GetReport(
      dispatch,
      setTenderArray,
      "tenderData",
      API_URL_GETData,
      { arguList: { id: 0, formData: vformData } },
      true
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    // const headerState = props.HeaderState;
    const Obj = JSON.parse(localStorage.getItem("YesBank"));

    if (
      !headerState ||
      !headerState.F_FirmMaster ||
      !headerState.F_PartnerMaster
    ) {
      alert("Missing required header state values");
      return;
    }
    let dueCount = 0;
    const formData = new FormData();

    const appendIfValid = (key, value) => {
      if (value !== null && value !== undefined && value !== "") {
        formData.append(key, value);
      } else {
        dueCount += 1;
      }
    };
    appendIfValid("F_FirmMaster", headerState.F_FirmMaster);
    appendIfValid("F_PartnerMaster", headerState.F_PartnerMaster);
    formData.append("F_PostMaster", 61); // Always append this since it's a fixed value
    formData.append("isAdd", false);
    appendIfValid("F_Post", newRow.F_Post);
    formData.append("Location", tenderData[0].Location);
    appendIfValid("Name", newRow.Name);
    appendIfValid("RelativeName", newRow.RelativeName);
    appendIfValid("F_RelativeMaster", newRow.F_RelativeMaster);
    appendIfValid("MobileNo", newRow.MobileNo);
    appendIfValid("StaffName", newRow.StaffName);
    appendIfValid("StaffMobNo", newRow.StaffMobNo);
    appendIfValid("GuardianName", newRow.GuardianName);
    appendIfValid("GuardianMobNo", newRow.GuardianMobNo);
    appendIfValid("AadhaarNo", newRow.AadhaarNo);
    appendIfValid("joiningdate", newRow.joiningdate);
    appendIfValid("AadharScan", newRow.AadharScan);
    appendIfValid("BankPassBook", newRow.BankPassBook);
    appendIfValid("PoliceVerificationScan", newRow.PoliceVerificationScan);
    appendIfValid("UAN", newRow.UAN);
    appendIfValid("PF", newRow.PF);
    appendIfValid("ESIC", newRow.ESIC);
    appendIfValid("IsPF", newRow.IsPF);
    appendIfValid("IsPFActive", newRow.IsPFActive);
    appendIfValid("F_PFTypeMaster", newRow.F_PFTypeMaster);
    appendIfValid("BankAccountNo", newRow.BankAccountNo);
    appendIfValid("BankName", newRow.BankName);
    appendIfValid("IFSC", newRow.IFSC);
    appendIfValid("Salary", newRow.Salary);
    appendIfValid("F_SalaryTypeMaster", newRow.F_SalaryTypeMaster);
    appendIfValid("dob", newRow.dob);
    formData.append("UserID", Obj.Id);
    formData.append("F_TenderFileMaster", tenderData[0].Id);
    formData.append("DuePoint", dueCount);
    // formData.append("LabourRegistrationNo", state.LabourRegistrationNoAuto?.[0]?.LabourRegistrationNoAuto);
    try {
      await Fn_AddEditData(
        dispatch,
        setState,
        { arguList: { id: state.id || 0, formData } },
        API_URL_SAVE,
        true,
        "NewJoiningLabour",
        navigate,
        "#"
      );

      toggleAdd();
      window.location.reload();
    } catch (error) {
      console.error("Error during form submission:", error);
      alert("Duplicate Mobile Number, Please try again");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewRow((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setNewRow((prev) => ({ ...prev, [name]: files[0] }));
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <Breadcrumbs title="LABOUR RECORD" breadcrumbItem="LABOUR RECORD" />

      {/* Top Selection Section */}
      <Card>
        <CardBody style={{ backgroundColor: "#c3e6cb" }}>
          <Row style={{ backgroundColor: "#c3e6cb" }} className="mb-3">
            {/* Partner List */}
            <Col md={2}>
              <div className="form-group">
                <label>PARTNER LIST</label>
                <select
                  className="form-select"
                  value={headerState.F_PartnerMaster}
                  name="F_PartnerMaster"
                  onChange={handleChange1}
                >
                  <option value="">Select Partner</option>
                  {state.PartnerArray.map((option) => (
                    <option key={option.Id} value={option.Id}>
                      {option.Name}
                    </option>
                  ))}
                </select>
              </div>
            </Col>

            {/* Firm List */}
            <Col md={2}>
              <div className="form-group">
                <label>FIRM LIST</label>
                <select
                  className="form-select"
                  value={headerState.F_FirmMaster}
                  name="F_FirmMaster"
                  onChange={handleChange1}
                >
                  <option value="">Select Firm</option>
                  {state.FirmPartnerArray.map((option) => (
                    <option key={option.Id} value={option.Id}>
                      {option.Name}
                    </option>
                  ))}
                </select>
              </div>
            </Col>

            {/* Year */}
            <Col md={2}>
              <div className="form-group">
                <label>YEAR</label>
                <select
                  className="form-select"
                  value={headerState.F_YearMaster}
                  name="F_YearMaster"
                  onChange={handleChange1}
                >
                  <option value="">Select Year</option>
                  {state.YearArray.map((item) => (
                    <option key={item.Id} value={item.Id}>
                      {item.Name}
                    </option>
                  ))}
                </select>
              </div>
            </Col>

            {/* Month */}
            <Col md={2}>
              <div className="form-group">
                <label>MONTH</label>
                <select
                  className="form-select"
                  value={headerState.F_MonthMaster}
                  name="F_MonthMaster"
                  onChange={handleChange1}
                >
                  <option value="">Select Month</option>
                  {state.MonthArray.map((item, index) => (
                    <option key={item.Id} value={item.Id}>
                      {item.Name}  {item.Count}
                    </option>
                  ))}
                </select>
              </div>
            </Col>

            {/* Post */}
            <Col md={4}>
              <div className="form-group">
                <label>POST</label>
                <select
                  className="form-select"
                  value={headerState.F_PostMasterT}
                  name="F_PostMasterT"
                  onChange={handleChange1}
                >
                  <option value="">Select Post</option>
                  {radioOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>

      {tenderData.length > 0 && (
        <>
          <hr />
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                {/* Serial numbers above headers */}
                <tr>
                  {Array.from({ length: 10 }, (_, i) => (
                    <th
                      key={i}
                      style={{
                        backgroundColor: "#c3e6cb",
                        textAlign: "center",
                      }}
                    >
                      {i + 1}
                    </th>
                  ))}
                </tr>
                <tr>
                  <th style={{ backgroundColor: "#f8d7da" }}>Sr No.</th>
                  <th style={{ backgroundColor: "#f8d7da" }}>Partner</th>
                  <th style={{ backgroundColor: "#f8d7da" }}>Firm</th>
                  <th style={{ backgroundColor: "#f8d7da" }}>Post</th>
                  <th style={{ backgroundColor: "#f8d7da" }}>File No</th>
                  <th style={{ backgroundColor: "#f8d7da" }}>Form No</th>
                  <th style={{ backgroundColor: "#f8d7da" }}>Location</th>
                  <th style={{ backgroundColor: "#f8d7da" }}>Department</th>
                  <th style={{ backgroundColor: "#f8d7da" }}>Work Type</th>
                  <th style={{ backgroundColor: "#f8d7da" }}>
                    Select Particular
                  </th>
                </tr>
              </thead>
              <tbody>
                {tenderData.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.Partner}</td>
                    <td>{item.Firm}</td>
                    <td>{item.Post}</td>
                    <td>{item["File No"]}</td>
                    <td>{item["Form No"]}</td>
                    <td>{item.Location}</td>
                    <td>{item.Department}</td>
                    <td>{item["Work Type"]}</td>
                    <td>
                      <select
                        className="form-select"
                        value={F_PostMasterL}
                        onChange={(e) => handleLabourChange(e, item.Id)}
                      >
                        <option value="">Select Particular</option>
                        {arr.map((particular) => (
                          <option key={particular.Id} value={particular.Id}>
                            {particular.Name}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <Modal isOpen={modalAdd} toggle={toggleAdd} size="xl">
        <ModalHeader toggle={toggleAdd}>New Joining Labour</ModalHeader>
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
                  <Input
                    type="select"
                    name="F_Post"
                    id="F_Post"
                    value={newRow.F_Post}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select</option>
                    {state.ParticularArray?.map((data) => (
                      <option key={data.Id} value={data.Id}>
                        {data.Name}
                      </option>
                    ))}
                  </Input>
                  {errorMessage && !newRow.F_Post && (
                    <div style={{ color: "red" }}>Post is required.</div>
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
                    value={tenderData?.[0]?.Location}
                  ></Input>
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="Name">4. Name</Label>
                  <Input
                    type="text"
                    name="Name"
                    id="Name"
                    value={newRow.Name}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>

            <Row>
              <Col md={4}>
                <FormGroup>
                  <Label for="RelativeName">5. Relative Name</Label>
                  <Input
                    type="text"
                    name="RelativeName"
                    id="RelativeName"
                    value={newRow.RelativeName}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="F_RelativeMaster">6. Relation Type</Label>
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
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="MobileNo">7. Mobile Number</Label>
                  <Input
                    type="number"
                    name="MobileNo"
                    id="MobileNo"
                    value={newRow.MobileNo}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>

            <Row>
              <Col md={4}>
                <FormGroup>
                  <Label for="StaffName">8. Staff Name</Label>
                  <Input
                    type="text"
                    name="StaffName"
                    id="StaffName"
                    value={newRow.StaffName}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="StaffMobNo">9. Staff Mobile Number</Label>
                  <Input
                    type="number"
                    name="StaffMobNo"
                    id="StaffMobNo"
                    value={newRow.StaffMobNo}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="GuardianName">10. Guardian Name</Label>
                  <Input
                    type="text"
                    name="GuardianName"
                    id="GuardianName"
                    value={newRow.GuardianName}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>

            <Row>
              <Col md={4}>
                <FormGroup>
                  <Label for="GuardianMobNo">11. Guardian Mobile Number</Label>
                  <Input
                    type="number"
                    name="GuardianMobNo"
                    id="GuardianMobNo"
                    value={newRow.GuardianMobNo}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="AadhaarNo">12. Aadhar Number</Label>
                  <Input
                    type="number"
                    name="AadhaarNo"
                    id="AadhaarNo"
                    value={newRow.AadhaarNo}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="joiningdate">13. Joining Date</Label>
                  <Input
                    type="date"
                    name="joiningdate"
                    id="joiningdate"
                    value={newRow.joiningdate}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>

            <Row>
              <Col md={4}>
                <FormGroup>
                  <Label for="AadhaarScan">14. Aadhaar Scan</Label>
                  <Input
                    type="file"
                    name="AadharScan"
                    id="AadharScan"
                    onChange={handleFileChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="BankPassBookScan">15. Bank Pass Book Scan</Label>
                  <Input
                    type="file"
                    name="BankPassBook"
                    id="BankPassBook"
                    onChange={handleFileChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="PoliceVerificationScan">
                    16. Police Verification Scan
                  </Label>
                  <Input
                    type="file"
                    name="PoliceVerificationScan"
                    id="PoliceVerificationScan"
                    onChange={handleFileChange}
                  />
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
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="UAN">18. UAN</Label>
                  <Input
                    type="number"
                    name="UAN"
                    id="UAN"
                    value={newRow.UAN}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="PF">19. PF</Label>
                  <Input
                    type="number"
                    name="PF"
                    id="PF"
                    value={newRow.PF}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
            </Row>

            <Row>
              <Col md={4}>
                <FormGroup>
                  <Label for="ESIC">20. ESIC</Label>
                  <Input
                    type="number"
                    name="ESIC"
                    id="ESIC"
                    value={newRow.ESIC}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="F_PFTypeMaster">21. PF For</Label>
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
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="IsPF">22. PF Toggle</Label>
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
                  <Label for="dob">23. DOB</Label>
                  <Input
                    type="date"
                    name="dob"
                    id="dob"
                    value={newRow.dob}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="BankAccountNo">24. Account Number</Label>
                  <Input
                    type="number"
                    name="BankAccountNo"
                    id="BankAccountNo"
                    value={newRow.BankAccountNo}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="BankName">25. Bank Name</Label>
                  <Input
                    type="text"
                    name="BankName"
                    id="BankName"
                    value={newRow.BankName}
                    onChange={handleChange}
                  ></Input>
                </FormGroup>
              </Col>
            </Row>

            <Row>
              <Col md={4}>
                <FormGroup>
                  <Label for="IFSC">26. IFSC Code</Label>
                  <Input
                    type="text"
                    name="IFSC"
                    id="IFSC"
                    value={newRow.IFSC}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>
              <Col md={4}>
                <FormGroup>
                  <Label for="Salary">27. Salary</Label>
                  <Input
                    type="number"
                    name="Salary"
                    id="Salary"
                    value={newRow.Salary}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Col>

              <Col md={4}>
                <FormGroup>
                  <Label for="F_SalaryTypeMaster">28. Salary Type</Label>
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
                </FormGroup>
              </Col>
            </Row>

            <div className="text-center mt-4">
              <Button color="primary" type="submit" onClick={handleSubmit}>
                Submit & Send to DUE-1
              </Button>
              <Button color="secondary" className="ms-2" onClick={toggleAdd}>
                Cancel
              </Button>
            </div>
          </Form>
        </ModalBody>
      </Modal>

      {/* Component Display Section */}
      {selectedPostMaster && (
        <Card className="mt-3">
          <CardBody>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5>
                {
                  arr.find((item) => item.Id == parseInt(selectedPostMaster))
                    ?.Name
                }
              </h5>
              <button
                className="btn btn-primary"
                onClick={() => setSelectedPostMaster("")}
              >
                Close
              </button>
            </div>

            {selectedPostMaster == 60 && (
              <NewJoiningLabour
                tenderArray={tenderArray}
                headerState={headerState}
              />
            )}
            {selectedPostMaster == 61 && (
              <DueWorkLabour
                tenderArray={tenderArray}
                headerState={headerState}
              />
            )}
            {selectedPostMaster == 62 && (
              <CurrentLabourData
                tenderArray={tenderArray}
                headerState={headerState}
              />
            )}
            {selectedPostMaster == 63 && (
              <LeftLabourData
                tenderArray={tenderArray}
                headerState={headerState}
              />
            )}
            {selectedPostMaster == 64 && (
              <ViewDemandVerify
                tenderArray={tenderArray}
                headerState={headerState}
              />
            )}
            {/* {selectedPostMaster == 65 && (
              <ViewLabourAttendenceReport tenderArray={tenderArray} headerState={headerState} selectedMonth={selectedMonth} />
            )} */}

            {selectedPostMaster == 65 && (
              <ViewLabourAttendenceReport
                tenderArray={tenderArray}
                headerState={headerState}
              />
            )}

            {selectedPostMaster == 66 && (
              <AttendenceReport
                tenderArray={tenderArray}
                headerState={headerState}
              />
            )}
            {selectedPostMaster == 67 && (
              <ViewPaymentSent
                tenderArray={tenderArray}
                headerState={headerState}
              />
            )}
            {selectedPostMaster == 68 && (
              <BankSheet tenderArray={tenderArray} headerState={headerState} />
            )}
            {selectedPostMaster == 69 && (
              <FinishSalaryRecord
                tenderArray={tenderArray}
                headerState={headerState}
              />
            )}
            {/* {selectedPostMaster == 72 && (
              <PF_ESIC_FillExcel tenderArray={tenderArray} headerState={headerState} />
            )} */}
          </CardBody>
        </Card>
      )}
    </div>
  );
};

export default LabourSearch;
