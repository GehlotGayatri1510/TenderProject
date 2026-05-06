import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import TenderTable from "./TenderTable";
import { Fn_FillListData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
} from "reactstrap";

const ViewBidNotAward = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const [modal, setModal] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [tenderArray, setTenderArray] = useState([]);
  const [state, setState] = useState({
    id: 0,
    WorkArray: [],
    FillArray: [],
    WorkerDetails: [],
    FirmArray: [],
    formData: {},
    isProgress: true,
  });

  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
  const API_URL1 = API_WEB_URLS.MASTER + "/0/token/BidAwardMaster";
  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/TenderFighttMaster";

  useEffect(() => { 
    Fn_FillListData(
      dispatch,
      setTenderArray,
      "gridData",
      `${API_URL1}/Id/${22}`,
    )      
   }, []);

  const toggleModal = (row) => {
    //console.log('row', row.Id)
    Fn_FillListData(
      dispatch,
      setState,
      "FillArray",
      API_URL2 + "/Id/" + row.Id
    );
    setState((prevState) => ({
      ...prevState,
      id: row.Id,
    }));
    setModal(!modal);
  };

  const handleWorker = (row) => {
    toggleWorker();
    Fn_FillListData(
      dispatch,
      setState,
      "WorkerDetails",
      API_URL11 + "/Id/" + row.Id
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
      backgroundColor: "#f8d7da",
    },
    cell: {
      border: "1px solid black",
      padding: "8px",
    },
    modalHeader: {
      backgroundColor: "#C6EBC5",
      color: "white",
      padding: "15px",
    },
    tableContainer: {
      overflowX: "auto",
    },
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <Breadcrumbs
        title="VIEW BID NOT AWARD"
        breadcrumbItem="VIEW BID NOT AWARD"
      />

      {tenderArray.length > 0 && (
        <TenderTable
          data={tenderArray}
          headerBgColor="#f8d7da"
          toggleModal={toggleModal}
          handleWorker={handleWorker}
        />
      )}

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

      <Modal isOpen={modal} toggle={toggleModal} size="lg">
        <ModalHeader toggle={toggleModal} style={styles.modalHeader}>
          <i className="fas fa-file-alt me-2"></i> Tender Search File Form
        </ModalHeader>
        <ModalBody>
          <div style={styles.tableContainer}>
            <table className="table table-bordered">
              <thead>
                <tr style={{ backgroundColor: "#C6EBC5" }}>
                  <th style={styles.header}>S.NO.</th>
                  <th style={styles.header}>PARTICULARS</th>
                  <th style={styles.header}>TYPE HERE</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    id: 1,
                    label: "FILE NO.",
                    value: state.FillArray?.[0]?.File_No || "",
                  },
                  {
                    id: 2,
                    label: "TENDER ID",
                    value: state.FillArray?.[0]?.T_ID || "",
                  },
                  {
                    id: 3,
                    label: "TENDER WORK",
                    value: state.FillArray?.[0]?.WORK || "",
                  },
                  {
                    id: 4,
                    label: "DEPARTMENT",
                    value: state.FillArray?.[0]?.DEPARTMENT || "",
                  },
                  {
                    id: 5,
                    label: "LOCATION",
                    value: state.FillArray?.[0]?.LOCATION || "",
                  },
                  {
                    id: 6,
                    label: "TENDER VALUE",
                    value: state.FillArray?.[0]?.T_Amt || "",
                  },
                  {
                    id: 7,
                    label: "WORKING DAYS",
                    value: state.FillArray?.[0]?.days || "",
                  },
                  {
                    id: 8,
                    label: "TENDER SEARCH FORM",
                    value: state.FillArray?.[0]?.Search_Form || "",
                  },
                  {
                    id: 9,
                    label: "EMD AMOUNT",
                    value: state.FillArray?.[0]?.EMD_Amt || "",
                  },
                  {
                    id: 10,
                    label: "EMD SCAN",
                    value: state.FillArray?.[0]?.EMD_SCAN || "",
                  },
                  {
                    id: 11,
                    label: "PROCESSING FEES",
                    value: state.FillArray?.[0]?.PFees || "",
                  },
                  {
                    id: 12,
                    label: "PROCESSING FEES SCAN",
                    value: state.FillArray?.[0]?.Processing_Scan || "",
                  },
                  {
                    id: 13,
                    label: "TENDER FEES",
                    value: state.FillArray?.[0]?.TF || "",
                  },
                  {
                    id: 14,
                    label: "TENDER FEES SCAN",
                    value: state.FillArray?.[0]?.TFSCAN || "",
                  },
                  {
                    id: 15,
                    label: "TENDER COPY SCAN",
                    value: state.FillArray?.[0]?.Copy_Scan || "",
                  },
                  {
                    id: 16,
                    label: "ONLINE/OFFLINE",
                    value: state.FillArray?.[0]?.ON_OFF || "",
                  },
                  {
                    id: 17,
                    label: "EPROC/SPPP/GEM/OTHER",
                    value: state.FillArray?.[0]?.Portal || "",
                  },
                  {
                    id: 18,
                    label: "ONLINE TENDER SUBMIT LAST DATE",
                    value: state.FillArray?.[0]?.CopyLast_date || "",
                  },
                  {
                    id: 19,
                    label:
                      "TENDER SUBMIT WITH HARD COPY IN DEPARTMENT LAST DATE",
                    value: state.FillArray?.[0]?.hardcopydate || "",
                  },
                  {
                    id: 20,
                    label: "ALL DD & SLIP SCAN",
                    value: state.FillArray?.[0]?.DD_SlipSCAN || "",
                  },
                  {
                    id: 21,
                    label: "TENDER LAST DATE ONLINE",
                    value: state.FillArray?.[0]?.OnlineLastDate || "",
                  },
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
    </div>
  );
};
export default ViewBidNotAward;
