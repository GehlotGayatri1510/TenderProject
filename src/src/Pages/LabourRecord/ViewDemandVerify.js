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
import NewTable from "./NewTable";

const ViewDemandVerify = ({ headerState}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [tenderArray, setTenderArray] = useState([]);
  const [modal2, setModal2] = useState(false);
  const toggleModal = () => setModal2(!modal2);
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
    ],

    BalanceMethod: [
      {
        Id: 1,
        Name: "Add",
      },
      {
        Id: 2,
        Name: "Return",
      },
    ],
    formData: {},
    WorkerDetails: [],
    isProgress: true,
  });

  const API_URL2 = API_WEB_URLS.MASTER + "/0/token/TenderUserLogLabourMaster";
  //const API_URL1 = API_WEB_URLS.MASTER + "/0/token/DemandLabourSalaryMaster";
  const API_URL_GET = `${API_WEB_URLS.ViewLabourSalaryMaster}/0/token`;

  useEffect(() => {
    let vformData = new FormData();
    vformData.append("Id", 1);
    vformData.append("F_FirmMaster", headerState.F_FirmMaster);
    vformData.append("F_PartnerMaster", headerState.F_PartnerMaster);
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

// useEffect(() => {
//     Fn_FillListData(
//       dispatch,
//       setTenderArray,
//       "gridData",
//       `${API_URL1}/Id/64`
//     );
//   }, [dispatch]);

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
          title="VIEW  DEMAND VERIFY"
          breadcrumbItem="VIEW DEMAND VERIFY"
        />

        <div style={{ overflowX: "auto" }}>
          <NewTable
            data={tenderArray}
            handleWorker={handleWorker}
            toggleModal={toggleModal}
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
export default ViewDemandVerify;
