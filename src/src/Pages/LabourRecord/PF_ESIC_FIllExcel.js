import React from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
//import TenderTable from "./TenderTable";
import { API_WEB_URLS } from "../../constants/constAPI";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
} from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import NewTable from "./NewTable";
//import TenderTable from "../Bank/TenderTable";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const PF_ESIC_FillExcel = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [selectedRows, setSelectedRows] = useState([]);
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [tenderArray, setTenderArray] = useState([]);
  const [state, setState] = useState({
    id: 0,
    formData: {},
    WorkerDetails: [],
    isProgress: true,
  });

  const API_URL1 = `${API_WEB_URLS.MASTER}/0/token/GetAttendanceExcel`;
  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/TenderUserLogLabourMaster";
  const API_URL_Update = `${API_WEB_URLS.NewLabourUpdate}/0/token`;

  useEffect(() => {
    Fn_FillListData(dispatch, setTenderArray, "gridData", `${API_URL1}/Id/0`);
  }, [dispatch]);

  const handleRowSelection = (rowIndex) => {
    setSelectedRows((prev) =>
      prev.includes(rowIndex)
        ? prev.filter((i) => i !== rowIndex)
        : [...prev, rowIndex]
    );
  };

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
          title="PF/ESIC FILL EXCEL"
          breadcrumbItem="PF/ESIC FILL EXCEL"
        />

        <div style={{ overflowX: "auto" }}>
          <NewTable
            data={tenderArray}
            handleWorker={handleWorker}
            handleRowSelection={handleRowSelection}
            // toggleA={toggleA}
          />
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
    </div>
  );
};
export default PF_ESIC_FillExcel;
