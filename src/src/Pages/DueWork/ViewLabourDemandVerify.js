import React from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_WEB_URLS } from "../../constants/constAPI";
import {
  Fn_FillListData,
  Fn_AddEditData,
  Fn_GetReport,
} from "../../store/Functions";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  FormGroup,
  Label,
  Input,
} from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import NewTable from "../LabourRecord/NewTable";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const ViewLabourDemandVerify = ({ HeaderState }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [tenderArray, setTenderArray] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);

  const [state, setState] = useState({
    id: 0,
    BankArray: [],
    LedgerArray: [],
    LedgerGroupArray: [],
    AmountDetails: [],
    PaymentMethod: [
      {
        Id: 1,
        Name: "Cash",
      },
      {
        Id: 2,
        Name: "Online/Bank",
      },
      {
        Id: 3,
        Name: "Cheque",
      },
      {
        Id: 4,
        Name: "DD",
      },
      {
        Id: 5,
        Name: "FDR",
      },
      {
        Id: 6,
        Name: "BG",
      },
    ],
    BalanceMethod: [
      {
        Id: 1,
        Name: "Add",
      },
      {
        Id: 2,
        Name: "Less",
      },
    ],
    formData: {},
    WorkerDetails: [],
    isProgress: true,
  });

  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/TenderUserLogLabourMaster";
  const API_URL_Update = `${API_WEB_URLS.NewLabourUpdate}/0/token`;
//    const API_URL1 = API_WEB_URLS.MASTER + "/0/token/DemandLabourSalaryMaster";

// useEffect(() => {
//     Fn_FillListData(
//       dispatch,
//       setTenderArray,
//       "gridData",
//       `${API_URL1}/Id/64`
//     );
//   }, [dispatch]);

  const API_URL_GET = `${API_WEB_URLS.ViewLabourSalaryMaster}/0/token`;

  useEffect(() => {
    let vformData = new FormData();
    vformData.append("Id", 1);
    vformData.append("F_FirmMaster", HeaderState.F_FirmMaster);
    vformData.append("F_PartnerMaster", HeaderState.F_PartnerMaster);
    vformData.append("F_PostMaster", 64);

    Fn_GetReport(
      dispatch,
      setTenderArray,
      "tenderData",
      API_URL_GET,
      { arguList: { id: 0, formData: vformData } },
      true
    );
  }, [dispatch]);

  const handleWorker = (row) => {
    toggleWorker();
    Fn_FillListData(
      dispatch,
      setState,
      "WorkerDetails",
      API_URL2 + "/Id/" + row.Id
    );
  };

  const handleRowSelection = (rowIndex) => {
    setSelectedRows((prev) =>
      prev.includes(rowIndex)
        ? prev.filter((i) => i !== rowIndex)
        : [...prev, rowIndex]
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
    formData.append("F_PostMasterTo", 67);
    formData.append("PaymentSent", true);
    formData.append("UserId", obj.Id);

    await Fn_AddEditData(
      dispatch,
      setState,
      { arguList: { id: state.id , formData } },
      API_URL_Update,
      true,
      "tenderArray",
      navigate,
      "#"
    );
    window.location.reload();
  };

  return (
    <div className="page-content">
      <div style={{ marginTop: "-70px" }}>
        <Breadcrumbs
          title="LABOUR PAYMENT DEMAND VERIFY"
          breadcrumbItem="LABOUR PAYEMNT DEMAND VERIFY"
        />

        <div style={{ overflowX: "auto" }}>
          <NewTable
            data={tenderArray}
            headerBgColor="#C8A1E0"
            SerialNoColor="#C6EBC5"
            handleWorker={handleWorker}
            handleRowSelection={handleRowSelection}
          />
        </div>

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
              <span>SEND TO PAYMENT SENT(LABOUR)</span>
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
export default ViewLabourDemandVerify;
