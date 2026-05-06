import React, { useState, useEffect } from "react";
import {
  Col,
  Container,
  Row,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Spinner,
} from "reactstrap";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Fn_AddEditData,
  Fn_DisplayData,
  Fn_FillListData,
  Fn_GetReport,
} from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { Card } from "react-bootstrap";

function AddEdit_AssignPost() {
  const API_URL_SAVE = `${API_WEB_URLS.AssignPost}/0/token`;
  const API_URL_EDIT = `${API_WEB_URLS.MASTER}/0/token/DepartmentMasterEdit/Id`;
  const API_URL = API_WEB_URLS.MASTER + "/0/token/DepartmentMaster";
  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/PostGroupMasterDept";
  const API_URL3 = API_WEB_URLS.GetAssignedPosts + "/0/token";
  const API_URL4 = API_WEB_URLS.MASTER + "/0/token/UserMasterAssign";
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/staffmasterrr";

  const [state, setState] = useState({
    id: 0,
    FillArray: [],
    FillArray2: [],
    FillArray3: [],
    FillArray4: [],
    FillArray5: [],
    formData: {},
    isProgress: true,
  });

  const [selectedDepartmentId, setSelectedDepartmentId] = useState(null);
  const [selectedDetailId, setSelectedDetailId] = useState(null);
  const [selectedSubPostIds, setSelectedSubPostIds] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // To handle loading state
  const [formErrors, setFormErrors] = useState({
    department: "",
    post: "",
    subpost: "",
    user: "",
  });
  const [userModalOpen, setUserModalOpen] = useState(false); // New state for user modal
  const [selectedUserData, setSelectedUserData] = useState(null); // New state for selected user data

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const Id = (location.state && location.state.Id) || 0;
    Fn_FillListData(dispatch, setState, "FillArray", API_URL + "/Id/0");
    if (Id > 0) {
      setState((prevState) => ({
        ...prevState,
        id: Id,
      }));
      Fn_DisplayData(dispatch, setState, Id, API_URL_EDIT);
    }
  }, [location.state, dispatch]);

  const handleDepartmentClick = (data) => {
    setSelectedDepartmentId(data.Id);
    setSelectedDetailId(null);
    setSelectedSubPostIds([]);
    setSelectedUserId(null);
    Fn_FillListData(
      dispatch,
      setState,
      "FillArray2",
      API_URL2 + "/Id/" + data.Id
    );
  };

  const handleDetailClick = (data) => {
    setSelectedDetailId(data.Id);
    setSelectedSubPostIds([]);
    setSelectedUserId(null);
    let vformData = new FormData();
    vformData.append("F_PostGroupmaster", data.Id || 0);
    Fn_GetReport(
      dispatch,
      setState,
      "FillArray3",
      API_URL3,
      { arguList: { id: 0, formData: vformData } },
      true
    );
  };

  const handleSubPostClick = (data) => {
    setSelectedSubPostIds((prevSelected) => {
      if (prevSelected.includes(data.Id)) {
        return prevSelected.filter((id) => id !== data.Id);
      } else {
        return [...prevSelected, data.Id];
      }
    });
    Fn_FillListData(
      dispatch,
      setState,
      "FillArray4",
      API_URL4 + "/Id/" + data.Id
    );
  };

  const handleUserClick = (data) => {
    setSelectedUserId(data.Id);
    setSelectedUserData(data); // Set selected user data
    setUserModalOpen(true); // Open user modal

    // Fetch data for API_URL1 when a user is clicked
    Fn_FillListData(
      dispatch,
      setState,
      "FillArray5",
      API_URL1 + "/Id/" + data.Id
    );
  };

  const handleSubmit = (data) => {
    let errors = {};
    if (!selectedDepartmentId)
      errors.department = "Please select a department.";
    if (!selectedDetailId) errors.post = "Please select a post.";
    if (selectedSubPostIds.length === 0)
      errors.subpost = "Please select at least one subpost.";
    if (!selectedUserId) errors.user = "Please select a user.";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Call Fn_FillListData before opening the modal
    Fn_FillListData(
      dispatch,
      setState,
      "FillArray5",
      API_URL1 + "/Id/" + data.Id
    );

    setModalOpen(true);
  };

  const handleConfirmSubmit = () => {
    const SubPostIdsString = selectedSubPostIds.join(",");
    const obj = JSON.parse(localStorage.getItem("YesBank"));

    let vformData = new FormData();
    vformData.append("F_StaffMaster", selectedUserId);
    vformData.append("F_PostMaster", SubPostIdsString);
    vformData.append("UserId", obj.Id);

    setIsLoading(true); // Show loading spinner
    Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: vformData } },
      API_URL_SAVE,
      true,
      "memberid",
      navigate,
      "/dashboard"
    );

    setModalOpen(false);
    setIsLoading(false); // Hide loading spinner after submission
  };

  const handleCancelSubmit = () => {
    setModalOpen(false);
  };

  const togglesubmit = () => {
    setModalOpen(true); // Open the confirmation modal
  };

  return (
    <div className="page-content">
      <Container boxed={true}>
        <Breadcrumbs title="Department Master" breadcrumbItem="Masters" />

        <style>
          {`
            .page-content {
              background-color: #f4f7fc;
              padding: 20px;
               margin-top: 15px;
            }
            
            h4 {
              margin-bottom: 15px;
              font-weight: bold;
            }

            .data-card {
              cursor: pointer;
              padding: 12px;
              border: 1px solid #ccc;
              border-radius: 5px;
              margin-bottom: 10px;
              transition: background-color 0.3s ease, transform 0.3s ease;
            }

            .data-card:hover {
              background-color: #e6f7ff;
              transform: translateY(-3px);
            }

            .data-card.selected {
              background-color: #d3d3d3;
              border-color: #a1a1a1;
            }

            .list-section {
              margin-bottom: 25px;
            }

            .text-danger {
              color: red;
              font-size: 0.9em;
            }

            .modal-confirm .modal-header {
              background-color: #007bff;
              color: white;
            }

            .modal-confirm .modal-body {
              font-size: 1.1em;
            }

            .modal-confirm .modal-footer button {
              padding: 10px 20px;
            }

            .modal-footer .btn-primary {
              background-color: #007bff;
              border-color: #007bff;
            }

            .modal-footer .btn-secondary {
              background-color: #6c757d;
              border-color: #6c757d;
            }

            button[disabled] {
              cursor: not-allowed;
            }
          `}
        </style>

        {/* <Row>
          <Col xs="4" sm="6" md="4" lg="3">
            {state.FillArray.length > 0 && (
              <div className="list-section">
                <h4>Departments</h4>
                {state.FillArray.map((data, i) => (
                  <div
                    key={i}
                    className={`data-card ${
                      selectedDepartmentId === data.Id ? "selected" : ""
                    }`}
                    onClick={() => handleDepartmentClick(data)}
                  >
                    {data.Name}
                  </div>
                ))}
                {formErrors.department && (
                  <p className="text-danger">{formErrors.department}</p>
                )}
              </div>
            )}
          </Col>

          <Col xs="4" sm="6" md="4" lg="3">
            {state.FillArray2.length > 0 && (
              <div className="list-section">
                <h4>Post</h4>
                {state.FillArray2.map((data, i) => (
                  <div
                    key={i}
                    className={`data-card ${
                      selectedDetailId === data.Id ? "selected" : ""
                    }`}
                    onClick={() => handleDetailClick(data)}
                  >
                    {data.Name}
                  </div>
                ))}
                {formErrors.post && (
                  <p className="text-danger">{formErrors.post}</p>
                )}
              </div>
            )}
          </Col>

          <Col xs="4" sm="6" md="4" lg="3">
            {state.FillArray3.length > 0 && (
              <div className="list-section">
                <h4>SubPost</h4>
                {state.FillArray3.map((data, i) => (
                  <div
                    key={i}
                    className={`data-card ${
                      selectedSubPostIds.includes(data.Id) ? "selected" : ""
                    }`}
                    onClick={() => handleSubPostClick(data)}
                  >
                    {data.Name}
                  </div>
                ))}
                {formErrors.subpost && (
                  <p className="text-danger">{formErrors.subpost}</p>
                )}
              </div>
            )}
          </Col>

          <Col xs="4" sm="6" md="4" lg="3">
            {state.FillArray4.length > 0 && (
              <div className="list-section">
                <h4>User</h4>
                {state.FillArray4.map((data, i) => (
                  <div
                    key={i}
                    className={`data-card ${
                      selectedUserId === data.Id ? "selected" : ""
                    }`}
                    onClick={() => handleUserClick(data)}
                  >
                    {data.Name}
                  </div>
                ))}
                {formErrors.user && (
                  <p className="text-danger">{formErrors.user}</p>
                )}
              </div>
            )}
          </Col>
        </Row> */}

<Row>
  <Col xs="4" sm="6" md="4" lg="3">
    {state.FillArray.length > 0 && (
      <div className="list-section">
        <h4>Departments</h4>
        {state.FillArray.map((data, i) => (
          <div
            key={i}
            className={`data-card ${selectedDepartmentId === data.Id ? "selected" : ""}`}
            onClick={() => handleDepartmentClick(data)}
          >
            <strong>{i + 1}.</strong> {data.Name}
          </div>
        ))}
        {formErrors.department && (
          <p className="text-danger">{formErrors.department}</p>
        )}
      </div>
    )}
  </Col>

  <Col xs="4" sm="6" md="4" lg="3">
    {state.FillArray2.length > 0 && (
      <div className="list-section">
        <h4>Post</h4>
        {state.FillArray2.map((data, i) => (
          <div
            key={i}
            className={`data-card ${selectedDetailId === data.Id ? "selected" : ""}`}
            onClick={() => handleDetailClick(data)}
          >
            <strong>{i + 1}.</strong> {data.Name}
          </div>
        ))}
        {formErrors.post && (
          <p className="text-danger">{formErrors.post}</p>
        )}
      </div>
    )}
  </Col>

  <Col xs="4" sm="6" md="4" lg="3">
    {state.FillArray3.length > 0 && (
      <div className="list-section">
        <h4>SubPost</h4>
        {state.FillArray3.map((data, i) => (
          <div
            key={i}
            className={`data-card ${selectedSubPostIds.includes(data.Id) ? "selected" : ""}`}
            onClick={() => handleSubPostClick(data)}
          >
            <strong>{i + 1}.</strong> {data.Name}
          </div>
        ))}
        {formErrors.subpost && (
          <p className="text-danger">{formErrors.subpost}</p>
        )}
      </div>
    )}
  </Col>

  <Col xs="4" sm="6" md="4" lg="3">
    {state.FillArray4.length > 0 && (
      <div className="list-section">
        <h4>User</h4>
        {state.FillArray4.map((data, i) => (
          <div
            key={i}
            className={`data-card ${selectedUserId === data.Id ? "selected" : ""}`}
            onClick={() => handleUserClick(data)}
          >
            {/* <strong>{i + 1}.</strong>  Id:{data.Id }  Name:{data.Name} */}

            <strong>{i + 1}.</strong>
  <span style={{ gap: "16px" }}><strong>Id:</strong> {data.Id}</span>
  <span style={{ gap: "16px" }}><strong>Name:</strong> {data.Name}</span>
          </div>
        ))}
        {formErrors.user && (
          <p className="text-danger">{formErrors.user}</p>
        )}
      </div>
    )}
  </Col>
</Row>


        {/* Save Button */}
        {selectedUserId && (
          <Row className="mt-4">
            <Col>
              <Button
                color="primary"
                onClick={() => setModalOpen(true)}
                disabled={isLoading}
              >
                {isLoading ? <Spinner size="sm" /> : "Save"}
              </Button>
            </Col>
          </Row>
        )}

        {/* Confirmation Modal */}
        <Modal
          isOpen={modalOpen}
          toggle={() => setModalOpen(false)}
          className="modal-confirm"
        >
          <ModalHeader toggle={() => setModalOpen(false)}>
            Confirm Submission
          </ModalHeader>
          <ModalBody>Are you sure you want to assign this post?</ModalBody>
          <ModalFooter>
            <Button color="primary" onClick={handleConfirmSubmit}>
              Confirm
            </Button>
            <Button color="secondary" onClick={handleCancelSubmit}>
              Cancel
            </Button>
          </ModalFooter>
        </Modal>

        {/* User Details Modal */}
        <Modal
          isOpen={userModalOpen}
          toggle={() => setUserModalOpen(false)}
          className="modal-confirm"
        >
          <ModalHeader
            toggle={() => setUserModalOpen(false)}
            style={{ backgroundColor: "#C6EBC5", color: "white" }}
          >
            <i className="fas fa-users me-2"></i>User Details
          </ModalHeader>
          <ModalBody>
            {selectedUserData && state.FillArray5.length > 0 && (
              <div>
                {state.FillArray5.map((item, index) => (
                  <Card key={index} className="mb-2 p-3">
                    <div>
                      <strong>Id:</strong> {item.Id}
                    </div>
                    <div>
                      <strong>Name:</strong> {item.Name}
                    </div>
                    <div>
                      <strong>Post Name:</strong> {item.PostName}
                    </div>
                    <div>
                      <strong>Relative Name:</strong> {item.RelativeName}
                    </div>
                    <div>
                      <strong>Relative Type:</strong> {item["Relative Type"]}
                    </div>
                    {/* <div><strong>Photo:</strong> {item.Photo}</div> */}
                    <div>
                      <strong>Joining Date:</strong> {item.JoiningDate}
                    </div>
                    <div>
                      <strong>Mobile No:</strong> {item.MobileNo}
                    </div>
                    <div>
                      <strong>Aadhar No:</strong> {item.AadharNo}
                    </div>
                    <div>
                      <strong>Name of Files:</strong> {item.AssignPosts}
                    </div>
                    <div>
                      <strong>Total Files(qty):</strong> {item.NoOfFiles}
                    </div>
                    {/* <div><strong>Aadhar Copy:</strong> {item.Aadhar}</div> */}
                    {/* <div><strong>Bank PassBook Copy:</strong> {item.BankPassBook}</div>
                      <div><strong>Police Verification Copy:</strong> {item.PoliceVerification}</div> */}
                  </Card>
                ))}
              </div>
            )}
          </ModalBody>
          <ModalFooter>
            <Button
              style={{
                backgroundColor: "#C6EBC5",
                color: "black",
                border: "none",
              }}
              onClick={togglesubmit}
            >
              Save
            </Button>
            <Button color="secondary" onClick={() => setUserModalOpen(false)}>
              Close
            </Button>
          </ModalFooter>
        </Modal>
      </Container>
    </div>
  );
}

export default AddEdit_AssignPost;
