import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../components/Common/Breadcrumb";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import New_Table from "./New_Table";
import { Fn_FillListData, Fn_AddEditData } from "../../store/Functions";
import { API_WEB_URLS } from "../../constants/constAPI";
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

const ViewDueTenderSearch = (props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal1, setModal1] = useState(false);
  const toggleWorker = () => setModal1(!modal1);
  const [modaladd, setModaladd] = useState(false);
  const toggleAdd = () => setModaladd(!modaladd);
  const [tenderArray, setTenderArray] = useState([]);

  const [state, setState] = useState({
    id: 0,
    OnlineArray: [],
    FileNo: [],
    PortalArray: [],
    CityArray: [],
    DepartmentArray: [],
    PartnerArray: [],
    FirmArray: [],
    ParticularArray: [],
    WorkArray: [],
    WorkerDetails: [],
    formData: {},
    isProgress: true,
  });

  const API_URL8 = `${API_WEB_URLS.MASTER}/0/token/NewTenderMaster`;
  const API_URL11 = API_WEB_URLS.MASTER + "/0/token/tenderuserlogmaster";
  const API_URL = API_WEB_URLS.MASTER + "/0/token/DueTenderWork";
  const API_URL_GET = `${API_WEB_URLS.GetTenderFight}/0/token`;

  useEffect(() => {
    const fetchData = async () => {
      try {
        await Promise.all([
          
          Fn_FillListData(
            dispatch,
            setTenderArray,
            "gridData",
            `${API_URL}/Id/${78}`
          ),
        ]);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [dispatch]);

  const handleWorker = (row) => {
    //  setWorkerDetails(row);
    toggleWorker();
    Fn_FillListData(
      dispatch,
      setState,
      "WorkerDetails",
      API_URL11 + "/Id/" + row.Id
    );
  };

  return (
    <div style={{ marginTop: "80px" }}>
      <Breadcrumbs
        title="VIEW TENDER DUE WORK- 1"
        breadcrumbItem="VIEW TENDER DUE WORK- 1"
      />

      {tenderArray.length > 0 && (
        <New_Table
          data={tenderArray}
          headerBgColor="#f8d7da"
           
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
export default ViewDueTenderSearch;
