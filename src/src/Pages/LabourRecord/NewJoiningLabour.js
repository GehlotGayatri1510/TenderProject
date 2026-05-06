import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useDispatch } from "react-redux";
import { Fn_AddEditData, Fn_FillListData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { useNavigate } from "react-router-dom";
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
import TenderTable from "./TenderTable";

const NewJoiningLabour = ({ headerState, tenderArray }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modalAdd, setModalAdd] = useState(false);
  const [selectedRowId, setSelectedRowId] = useState(null);

  const toggleAdd = (row) => {
    setSelectedRowId(row?.Id);
    setModalAdd(!modalAdd);
  };

  const [state, setState] = useState({
    id: 0,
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

  const [errorMessage, setErrorMessage] = useState("");
  const API_URL2 = `${API_WEB_URLS.MASTER}/0/token/LPostMaster`;
  const API_URL3 = `${API_WEB_URLS.MASTER}/0/token/CityMaster`;
  const API_URL4 = `${API_WEB_URLS.MASTER}/0/token/LabourRegistrationNo`;
  const API_URL_SAVE = `${API_WEB_URLS.LabourJoiningForm}/0/token`;

  useEffect(() => {
    // Load Posts
    Fn_FillListData(dispatch, setState, "ParticularArray", `${API_URL2}/Id/0`);

    // Load Cities
    Fn_FillListData(dispatch, setState, "CityArray", `${API_URL3}/Id/0`);

    Fn_FillListData(
      dispatch,
      setState,
      "LabourRegistrationNoAuto",
      `${API_URL4}/Id/0`
    );
  }, [dispatch]);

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
    formData.append("Location", tenderArray[0].Location);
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
    formData.append("F_TenderFileMaster", selectedRowId);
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
      <Breadcrumbs
        title="NEW JOINING LABOUR"
        breadcrumbItem="NEW JOINING LABOUR"
      />
      {tenderArray.length > 0 && (
        <TenderTable data={tenderArray} toggleAdd={toggleAdd} />
      )}
      <br />

      <Modal isOpen={modalAdd} toggle={toggleAdd} size="lg">
        <ModalHeader
          toggle={toggleAdd}
          style={{ backgroundColor: "#C6EBC5", color: "white" }}
        >
          JOINING FORM (DUE-1)
        </ModalHeader>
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
                    value={tenderArray?.[0]?.Location}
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
    </div>
  );
};

export default NewJoiningLabour;
