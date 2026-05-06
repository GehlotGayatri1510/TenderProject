
import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useDispatch } from "react-redux";
// import New_Table from "./New_Table";
import TenderTable from "./TenderTable";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button
} from "reactstrap";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const TimeForNextTender = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [modalWorker, setModalWorker] = useState(false);
  const toggleWorker = () => setModalWorker(!modalWorker);

  const [modalTimer, setModalTimer] = useState(false);
  const toggleTimer = () => setModalTimer(!modalTimer);

  const [tenderArray, setTenderArray] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedRowData, setSelectedRowData] = useState(null); // 🛠️ Track current row for timer

  const [state, setState] = useState({
    id: 0,
    setTimer: "",
    WorkerDetails: [],
    WorkingDays: [],
    Timer: [],
    formData: {},
    isProgress: true,
  });

  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
  const API_URL12 = API_WEB_URLS.MASTER + "/0/token/WorkingDaysMaster";
  const API_URL13 = API_WEB_URLS.MASTER + "/0/token/NewTenderTimeMaster";
  const API_URL_UpdateTimer = API_WEB_URLS.UpdateTimer + "/0/token";
   const API_URL_Update = `${API_WEB_URLS.NewTenderUpdate}/0/token`; 

  useEffect(() => {
    const fetchData = async () => {
      try {
        await Promise.all([
          Fn_FillListData(dispatch, setTenderArray, "gridData", `${API_URL13}/Id/14`),
          Fn_FillListData(dispatch, setState, "WorkingDays", `${API_URL12}/Id/0`),
        ]);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [dispatch]);

  const handleTimerOpen = (row) => {
    setSelectedRowData(row); // 🛠️ Save selected row to use later
    toggleTimer();
  };

  const handleSaveTimer = () => {
    if (!selectedRowData) {
      alert("No row selected");
      return;
    }

    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Id", selectedRowData.Id);
    formData.append("setTimer", state.setTimer);
    formData.append("UserId", obj.Id);

    try {
      Fn_AddEditData(
        dispatch,
        setState,
        { arguList: { id: 1, formData: formData } },
        API_URL_UpdateTimer,
        true,
        "NewTender",
        navigate,
        "#"
      );
      toggleTimer();
    } catch (error) {
      console.error("Error adding data:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prev) => ({ ...prev, [name]: value }));
  };

  const handleRowSelection = (index) => {
    setSelectedRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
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
      formData.append("F_PostMasterTo",  74);
      formData.append("UserId",  obj.Id);
       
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
    }

  const handleWorker = (row) => {
    toggleWorker();
    Fn_FillListData(dispatch, setState, "WorkerDetails", `${API_URL11}/Id/${row.Id}`);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <Breadcrumbs title="TENDER FOR NEXT YEAR CURRENT" breadcrumbItem="TENDER FOR NEXT YEAR CURRENT" />

      {tenderArray.length > 0 && (
        <TenderTable
          data={tenderArray}
          handleRowSelection={handleRowSelection}
          handlebtn1={handleTimerOpen} // 🛠️ Modified to open modal and save row
          headerBgColor="#f8d7da"
          handleWorker={handleWorker}
          style={{ marginBottom: "-18vh" }}
        />
      )}

      <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: '18vh'
              }}
            >
              <span style={{ marginRight: "20px" }}>
                 
                   <Button
                  style={{ backgroundColor: '#3A7D44', border: "none", color: 'black' }}
                  className="d-flex align-items-center mt-2"
                  onClick={handlebtn1}
                  >
                  <span>SEND TO TENDER FOR NEXT YEAR LEFT</span>
                  <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
                   </Button>
                 
                   
              </span>
            </div>

      {/* Worker Modal */}
      <Modal isOpen={modalWorker} toggle={toggleWorker} size="lg">
        <ModalHeader toggle={toggleWorker} style={{ backgroundColor: "#C6EBC5", color: "white" }}>
          <i className="fas fa-users me-2"></i> Work Description By Work Holder
        </ModalHeader>
        <ModalBody className="p-4">
          {state.WorkerDetails.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-bordered table-hover">
                <thead>
                  <tr>
                    <th style={{ backgroundColor: "#f8d7da" }}>Worker</th>
                    <th style={{ backgroundColor: "#f8d7da" }}>From Position</th>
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
            <i className="fas fa-times me-1"></i> Close
          </Button>
        </ModalFooter>
      </Modal>

      {/* Timer Modal */}
      <Modal isOpen={modalTimer} toggle={toggleTimer} style={{ maxWidth: "500px", margin: "auto" }}>
        <ModalHeader
          toggle={toggleTimer}
          style={{ backgroundColor: "#C6EBC5", color: "white", fontWeight: "bold" }}
        >
          <i className="fas fa-users me-2"></i> Set Timer
        </ModalHeader>
        <ModalBody style={{ padding: "20px" }}>
          <div style={{ display: "flex", flexDirection: "column", marginTop: "10px" }}>
            <label style={{ marginBottom: "5px", fontWeight: "bold" }}>New Timer</label>
            <input
              type="date"
              value={state.setTimer}
              name="setTimer"
              onChange={handleChange}
            />
          </div>
        </ModalBody>
        <ModalFooter style={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            style={{
              backgroundColor: "#C6EBC5",
              color: "black",
              fontWeight: "bold",
              border: "none",
            }}
            onClick={handleSaveTimer}
          >
            Save
          </Button>
          <Button color="secondary" onClick={toggleTimer}>
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default TimeForNextTender;
