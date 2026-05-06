import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import TenderTable from "./TenderTable";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
} from "reactstrap";

const BidAward = ({tenderArray}) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1); 
  const [selectedRows, setSelectedRows] = useState([]); 
  const [modal, setModal] = useState(false);
  const [emdModal, setEmdModal] = useState(false);
  const [processingModal, setProcessingModal] = useState(false);
  const [state, setState] = useState({
    id: 0,
    WorkArray: [],
    WorkerDetails:[],
    FirmArray: [],
    FillArray: [],
    formData: {},
    isProgress: true,
  });

  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
  const API_URL_Update = `${API_WEB_URLS.NewTenderUpdate}/0/token`; 
  const API_URL6 = `${API_WEB_URLS.MASTER}/0/token/FirmPartnerMasterbyId`;
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/TenderFighttMaster";

  useEffect(() => { 
    Fn_FillListData(
      dispatch,
      setState,
      "FirmArray",
      `${API_URL6}/Id/0`
    )        
  }, []);

  const getCommaSeparatedIds = () =>
    selectedRows
      .map((index) => tenderArray[index]?.Id)
      .filter(Boolean)
      .join(",");

  const toggleModal = (row) => {
    Fn_FillListData(
      dispatch,
      setState,
      "FillArray",
      API_URL1 + "/Id/" + row.Id
    );
    setState((prevState) => ({
      ...prevState,
      id: row.Id,
    }));
    setModal(!modal);
  };

  const handleEmdWorkStart = () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return;
    }
    setEmdModal(true);
  };

  const handleTenderFees = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return;
    }

    const IdsString = getCommaSeparatedIds();
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 24);
    formData.append("UserId", obj.Id);
    formData.append("IsEMDAmt", false);
    formData.append("IsProcessingFees", false);
    formData.append("IsTenderFees", true);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 1, formData: formData } },
      API_URL_Update,
      true,
      "NewTender",
      navigate,
      "#"
    );

    setEmdModal(false);
    setProcessingModal(true);
  };

  const handleProcessingFees = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return;
    }

    const IdsString = getCommaSeparatedIds();
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 25);
    formData.append("UserId", obj.Id);
    formData.append("IsEMDAmt", false);
    formData.append("IsTenderFees", false);
    formData.append("IsProcessingFees", true);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 1, formData: formData } },
      API_URL_Update,
      true,
      "NewTender",
      navigate,
      "#"
    );

    setProcessingModal(false);
    
    // Now send to EMD work start form
    const emdFormData = new FormData();
    emdFormData.append("Ids", IdsString);
    emdFormData.append("F_PostMasterTo", 30);
    emdFormData.append("UserId", obj.Id);
    emdFormData.append("WorkStatus", true);
    emdFormData.append("IsEMDAmt", true);
    emdFormData.append("IsProcessingFees", false);
    emdFormData.append("IsTenderFees", false);
    
    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: 0, formData: emdFormData } },
      API_URL_Update,
      true,
      "NewTender",
      navigate,
      "#"
    );
    
    window.location.reload();
  };

  const handlebtn4 = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return;
    }

    const IdsString = getCommaSeparatedIds();
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 30);
    formData.append("UserId", obj.Id);
    formData.append("WorkStatus", true);
    formData.append("IsEMDAmt", true);
    formData.append("IsProcessingFees", false);
    formData.append("IsTenderFees", false);
    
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
    
    window.location.reload();
  };

  const handlebtn5 = async () => {
    if (selectedRows.length === 0) {
      alert("Please select the row");
      return;
    }

    const IdsString = getCommaSeparatedIds();
    const obj = JSON.parse(localStorage.getItem("YesBank"));
    let formData = new FormData();
    formData.append("Ids", IdsString);
    formData.append("F_PostMasterTo", 20);
    formData.append("UserId", obj.Id);
    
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
    
    window.location.reload();
  };

  const handleWorker = (row) => {   
    toggleWorker();
    Fn_FillListData(dispatch, setState, "WorkerDetails", API_URL11 + "/Id/" + row.Id);
  };

  const handleRowSelection = (index) => {
    setSelectedRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const styles = {
    modalBody: {
      borderCollapse: "collapse",
      padding: "8px",
    },
    header: {
      border: "1px solid black",
      padding: "8px",
    },
    cell: {
      border: "1px solid black",
      padding: "8px",
    },
    modalHeader: {
      backgroundColor: "#C6EBC5",
      color: "white",
      padding: "15px"
    },
    tableContainer: {
      overflowX: "auto"
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <Breadcrumbs
        title="BID AWARD"
        breadcrumbItem="BID AWARD"
      />

      {tenderArray.length > 0 && (
        <TenderTable
          data={tenderArray}
          headerBgColor="#f8d7da"
          toggleModal={toggleModal}
          handleRowSelection={handleRowSelection}
          handleWorker = {handleWorker}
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
            onClick={handleEmdWorkStart}
          >
            <span>SEND EMD AMOUNT TO(WORK STARTED FORM)</span>
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </Button>

          <Button
            className="bg-primary d-flex align-items-center mt-2"
            onClick={() => handlebtn5()}
          >
            <span>BACK TO TENDER FINANCIAL OPEN</span>
            <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
          </Button>
        </span>
      </div>

      <Modal isOpen={emdModal} toggle={() => setEmdModal(false)} size="lg">
        <ModalHeader toggle={() => setEmdModal(false)} style={styles.modalHeader}>
          <i className="fas fa-file-alt me-2"></i> EMD Work Start Process
        </ModalHeader>
        <ModalBody>
          <div className="text-center p-4">
            <p>Please complete the following steps in order:</p>
            <div className="d-flex flex-column gap-3">
              <Button
                style={{ backgroundColor: '#3A7D44', border: "none", color: 'black' }}
                className="d-flex align-items-center justify-content-center"
                onClick={handleTenderFees}
              >
                <span>1. Send to Tender Fees</span>
                <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
              </Button>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button 
            style={{ backgroundColor: '#3A7D44', border: "none", color: 'black' }}
            onClick={() => setEmdModal(false)}
          >
            <i className="fas fa-times me-1"></i>Close
          </Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={processingModal} toggle={() => setProcessingModal(false)} size="lg">
        <ModalHeader toggle={() => setProcessingModal(false)} style={styles.modalHeader}>
          <i className="fas fa-file-alt me-2"></i> Processing Fees Step
        </ModalHeader>
        <ModalBody>
          <div className="text-center p-4">
            <p>Please complete the following step:</p>
            <div className="d-flex flex-column gap-3">
              <Button
                style={{ backgroundColor: '#3A7D44', border: "none", color: 'black' }}
                className="d-flex align-items-center justify-content-center"
                onClick={handleProcessingFees}
              >
                <span>2. Send to Processing Fees</span>
                <FontAwesomeIcon icon={faArrowRight} className="ms-2" />
              </Button>
            </div>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button 
            style={{ backgroundColor: '#3A7D44', border: "none", color: 'black' }}
            onClick={() => setProcessingModal(false)}
          >
            <i className="fas fa-times me-1"></i>Close
          </Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={modal} toggle={toggleModal} size="lg">
        <ModalHeader toggle={toggleModal} style={styles.modalHeader}>
          <i className="fas fa-file-alt me-2"></i> Tender Search File Form
        </ModalHeader>
        <ModalBody>
          <div style={styles.tableContainer}>
            <table className="table table-bordered">
              <thead>
                <tr style={{backgroundColor: "#C6EBC5"}}>
                  <th style={styles.header}>S.NO.</th>
                  <th style={styles.header}>PARTICULARS</th>
                  <th style={styles.header}>TYPE HERE</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 1, label: "FILE NO.", value: state.FillArray?.[0]?.File_No || '' },
                  { id: 2, label: "TENDER ID", value: state.FillArray?.[0]?.T_ID || '' },
                  { id: 3, label: "TENDER WORK", value: state.FillArray?.[0]?.WORK || '' },
                  { id: 4, label: "DEPARTMENT", value: state.FillArray?.[0]?.DEPARTMENT || '' },
                  { id: 5, label: "LOCATION", value: state.FillArray?.[0]?.LOCATION || '' },
                  { id: 6, label: "TENDER VALUE", value: state.FillArray?.[0]?.T_Amt || '' },
                  { id: 7, label: "WORKING DAYS", value: state.FillArray?.[0]?.days || '' },
                  { id: 8, label: "TENDER SEARCH FORM", value: state.FillArray?.[0]?.Search_Form || '' },
                  { id: 9, label: "EMD AMOUNT", value: state.FillArray?.[0]?.EMD_Amt || '' },
                  { id: 10, label: "EMD SCAN", value: state.FillArray?.[0]?.EMD_SCAN || '' },
                  { id: 11, label: "PROCESSING FEES", value: state.FillArray?.[0]?.PFees || '' },
                  { id: 12, label: "PROCESSING FEES SCAN", value: state.FillArray?.[0]?.Processing_Scan || '' },
                  { id: 13, label: "TENDER FEES", value: state.FillArray?.[0]?.TF || '' },
                  { id: 14, label: "TENDER FEES SCAN", value: state.FillArray?.[0]?.TFSCAN || '' },
                  { id: 15, label: "TENDER COPY SCAN", value: state.FillArray?.[0]?.Copy_Scan || '' },
                  { id: 16, label: "ONLINE/OFFLINE", value: state.FillArray?.[0]?.ON_OFF || '' },
                  { id: 17, label: "EPROC/SPPP/GEM/OTHER", value: state.FillArray?.[0]?.Portal || '' },
                  { id: 18, label: "ONLINE TENDER SUBMIT LAST DATE", value: state.FillArray?.[0]?.CopyLast_date || '' },
                  { id: 19, label: "TENDER SUBMIT WITH HARD COPY IN DEPARTMENT LAST DATE", value: state.FillArray?.[0]?.hardcopydate || '' },
                  { id: 20, label: "ALL DD & SLIP SCAN", value: state.FillArray?.[0]?.DD_SlipSCAN || '' },
                  { id: 21, label: "TENDER LAST DATE ONLINE", value: state.FillArray?.[0]?.OnlineLastDate || '' }
                ].map((item) => (
                  <tr key={item.id}>
                    <td style={styles.cell}>{item.id}</td>
                    <td style={styles.cell}>{item.label}</td>
                    <td style={styles.cell}>
                      <Input type="text" value={item.value} disabled />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModal}>
            <i className="fas fa-times me-1"></i>Close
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
  );
};
export default BidAward;
