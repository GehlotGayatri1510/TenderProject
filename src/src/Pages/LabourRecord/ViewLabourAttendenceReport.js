import React from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_WEB_URLS } from "../../constants/constAPI";
import { Fn_FillListData, Fn_GetReport } from "../../store/Functions";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Row,
  Col,
  Label,
} from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";
// import NewTable from "./NewTable";
import AttendenceTable from "./AttendenceTable";

const ViewLabourAttendenceReport = ({ headerState , selectedMonth}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [tenderArray, setTenderArray] = useState([]);
  const [state, setState] = useState({
    id: 0,
    formData: {},
    WorkerDetails: [],
    isProgress: true,
  });

  const API_URL_GET = `${API_WEB_URLS.GetAttReport}/0/token`;
  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/TenderUserLogLabourMaster";
  
  
// Trigger API call when Year or Month changes
useEffect(() => {
  let vformData = new FormData();
  vformData.append("F_FirmMaster", headerState.F_FirmMaster);
  vformData.append("F_PartnerMaster", headerState.F_PartnerMaster);
  vformData.append("F_PostMaster", 0);
  vformData.append("Month", headerState.F_MonthMaster);
  vformData.append("Year", headerState.F_YearMaster);

  Fn_GetReport(
    dispatch,
    setTenderArray,
    "tenderData",
    API_URL_GET,
    { arguList: { id: 0, formData: vformData }},
    true
  );
}, [selectedMonth]);


  const handleWorker = (row) => {
    toggleWorker();
    Fn_FillListData(
      dispatch,
      setState,
      "WorkerDetails",
      API_URL2 + "/Id/" + row.Id
    );
  };

  return (
    <div className="page-content">
      <div style={{ marginTop: "-70px" }}>
        <Breadcrumbs
          title="VIEW LABOUR ATTENDENCE REPORT"
          breadcrumbItem="VIEW LABOUR ATTENDENCE REPORT"
        />

        <div style={{ overflowX: "auto" }}>
          <AttendenceTable data={tenderArray} handleWorker={handleWorker} />
        </div>

        <Modal isOpen={modal1} toggle={toggleWorker} size="lg">
          <ModalHeader toggle={toggleWorker} className="bg-primary text-white">
            <i className="fas fa-users me-2"></i>Work Description By Work Holder
          </ModalHeader>
          <ModalBody className="p-4">
            {state.WorkerDetails.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-bordered table-hover">
                  <thead>
                    <tr>
                      <th className="text-center bg-light">Worker</th>
                      <th className="text-center bg-light">From Position</th>
                      <th className="text-center bg-light">To Position</th>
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
    </div>
  );
};
export default ViewLabourAttendenceReport;
