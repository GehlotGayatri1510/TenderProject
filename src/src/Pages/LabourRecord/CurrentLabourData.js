import React from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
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
import 'bootstrap/dist/css/bootstrap.min.css';
import TenderTable from "./TenderTable";

const CurrentLabourData = ({ headerState , tenderArray }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [modal2, setModal2] = useState(false);
  const toggleModal = () => setModal2(!modal2);
  // const [tenderArray, setTenderArray] = useState([]); 
  const [state, setState] = useState({
    id: 0,
    formData: {},
    WorkerDetails:[],
    AmtDetails: [],
    isProgress: true,
  });

  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/LabourLedgerMaster";
  //const API_URL1 = API_WEB_URLS.MASTER + "/0/token/CurrentLabourData";
  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/TenderUserLogLabourMaster"; 

  //  useEffect(() => {
  //   Fn_FillListData(
  //     dispatch,
  //     setTenderArray,
  //     "gridData",
  //     `${API_URL1}/${headerState.F_PartnerMaster}/${headerState.F_FirmMaster}`
  //   );
  //   }, [dispatch]);
       
  const handleWorker = (row) => {   
    toggleWorker();
    Fn_FillListData(dispatch, setState, "WorkerDetails", API_URL2 + "/Id/" + row.Id);
}  
 
const handleChange = (e) => {
  setState({ ...state, [e.target.name]: e.target.value });
};

 const handleLedger = async (row) => {
    await Fn_FillListData(
      dispatch,
      setState,
      "AmtDetails",
      API_URL11 + "/Id/" + row.Id
    );
    toggleModal();
  };

  return (
    <div className="page-content">
    <div style={{ marginTop: "-70px" }}>
    <Breadcrumbs title="CURRENT LABOUR DATA" breadcrumbItem="CURRENT LABOUR DATA" />
     
  <div style={{ overflowX: "auto" }}>
   {tenderArray.length > 0 && (
       <TenderTable
       data={tenderArray}
       toggleModal = {toggleModal}
       handleWorker = {handleWorker}  
       handleLedger={handleLedger}  
       />
      )}
    </div>

      <Modal isOpen={modal2} toggle={toggleModal} size="lg">
                <ModalHeader
                  toggle={toggleModal}
                  style={{ backgroundColor: "#C6EBC5", color: "white" }}
                >
                  <i className="fas fa-users me-2"></i> View Ledger
                </ModalHeader>
                <ModalBody className="p-4">
                  {state.AmtDetails.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-bordered table-hover">
                        <thead>
                          <tr>
                            <th style={{ backgroundColor: "#f8d7da" }}>Date</th>
                            <th style={{ backgroundColor: "#f8d7da" }}>Particular</th>
                            <th style={{ backgroundColor: "#f8d7da" }}>Amount</th>
                            <th style={{ backgroundColor: "#f8d7da" }}>Date</th>
                            <th style={{ backgroundColor: "#f8d7da" }}>Particular</th>
                            <th style={{ backgroundColor: "#f8d7da" }}>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          {state.AmtDetails.map((amt) => (
                            <tr key={amt.Id}>
                              <td>{amt.Date}</td>
                              <td>{amt.Month}</td>
                              <td>{amt.FixSalary}</td>
                              <td>{amt.VoucherDate}</td>
                              <td>{amt.Particular}</td>
                              <td>{amt.Amount}</td>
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
                  <Button color="secondary" onClick={toggleModal}>
                    <i className="fas fa-times me-1"></i> Close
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
export default CurrentLabourData;
