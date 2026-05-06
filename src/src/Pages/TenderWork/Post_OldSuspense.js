import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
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
import NewTenderTable from "./NewTenderTable";

const Post_OldSuspense = (props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tenderData, setTenderData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [state, setState] = useState({
    id: 0,
    WorkerDetails: [],
    F_TenderFileMasterH: null,
    formData: {},
    isProgress: true,
  });

  const API_URL_SAVE = `${API_WEB_URLS.TenderFileMasterL}/0/token`;
  const API_URL_GET = `${API_WEB_URLS.GetTenderData}/0/token`;
  const API_URL9 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";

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

  const handleWorker = (row) => {
    console.log("I am here", row);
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
      <Breadcrumbs title="OLD SUSPENSE" breadcrumbItem="OLD SUSPENSE" />

      {tenderData.length > 0 && (
        <NewTenderTable
          data={tenderData}
          headerBgColor="#f8d7da"
          SerialNoColor="#C6EBC5"
          handleWorker={handleWorker}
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
            <span>SEND TO OLD DUE</span>
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </Button>

          <Button
            style={{
              backgroundColor: "#3A7D44",
              border: "none",
              color: "black",
            }}
            className="d-flex align-items-center mt-2"
            onClick={handlebtn2}
          >
            <span>SEND TO OLD END</span>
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
            <span>SEND TO OLD START LIST</span>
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
export default Post_OldSuspense;
